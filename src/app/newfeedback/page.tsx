"use client";

import { useState } from "react";
import Image from "next/image";
import Navbar from "../../components/NavBar";
import Footer from "../../components/Footer";

export default function FeedbackFormPage() {
  const [activeTab, setActiveTab] = useState<"org" | "emp">("org");

  return (
    <>
      <Navbar />

      <div className="w-full min-h-screen flex items-start justify-center bg-gray-50 py-10 px-4">
        <div className="w-full max-w-3xl bg-white rounded-2xl shadow-md p-6 md:p-10">
          {/* TOP TABS */}
          <div className="flex justify-center space-x-10 border-b pb-3">
            <button
              onClick={() => setActiveTab("org")}
              className={`text-lg font-semibold pb-2 ${
                activeTab === "org"
                  ? "text-black border-b-4 border-[#C07D27]"
                  : "text-gray-600"
              }`}
            >
              Organization
            </button>

            <button
              onClick={() => setActiveTab("emp")}
              className={`text-lg font-semibold pb-2 ${
                activeTab === "emp"
                  ? "text-black border-b-4 border-[#C07D27]"
                  : "text-gray-600"
              }`}
            >
              Employee
            </button>
          </div>

          {/* FORM CONTENT */}
          <div className="mt-6">
            {activeTab === "org" ? <OrganizationForm /> : <EmployeeForm />}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

/* ---------------------------------------------------------------- */
/* ------------------------ ORGANIZATION FORM --------------------- */
/* ---------------------------------------------------------------- */

function OrganizationForm() {
  const [type, setType] = useState("Comment");
  const [importanceValues, setImportanceValues] = useState<string[]>([]);
  const [desc, setDesc] = useState("");

  const [contactPhone, setContactPhone] = useState(false);
  const [contactEmail, setContactEmail] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("+251");

  const [isRecording, setIsRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
  const [audioChunks, setAudioChunks] = useState<Blob[]>([]);
  const [audioURL, setAudioURL] = useState<string>("");

  const maxChars = 3500;

  const handleRecording = async () => {
    if (!isRecording) {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      setMediaRecorder(recorder);
      setAudioChunks([]);

      recorder.ondataavailable = (e) => {
        setAudioChunks((prev) => [...prev, e.data]);
      };

      recorder.onstop = () => {
        const blob = new Blob(audioChunks, { type: "audio/webm" });
        const url = URL.createObjectURL(blob);
        setAudioURL(url);
      };

      recorder.start();
      setIsRecording(true);
    } else {
      mediaRecorder?.stop();
      setIsRecording(false);
    }
  };

  return (
    <form className="mt-1 space-y-6">
      <Input label="Organization name" placeholder="Type organization name" />

      {/* TYPE + DATE */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Select Type</label>
          <select
            className="w-full border rounded-md px-3 py-2 text-sm"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option>Comment</option>
            <option>Compliance</option>
            <option>Recommendation</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Date of Issue</label>
          <input type="date" className="w-full border rounded-md px-3 py-2 text-sm" />
        </div>
      </div>

      {/* COMMENT */}
      {type === "Comment" && <RateOrSeverity title="Rate the Service" />}

      {/* COMPLIANCE */}
      {type === "Compliance" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* LEFT: Severity Issue */}
          <RateOrSeverity title="Severity Issue" extraOptions={["Critical"]} />

          {/* RIGHT: Rate the Service */}
          <RateOrSeverity title="Rate the Service" />
        </div>
      )}

      {/* RECOMMENDATION */}
      {type === "Recommendation" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* LEFT COLUMN → Importance */}
          <div>
            <label className="block text-sm font-medium mb-1">Importance Level</label>
            <ImportanceDropdown
              selectedValues={importanceValues}
              setSelectedValues={setImportanceValues}
            />
          </div>

          {/* RIGHT COLUMN → Preferred Contact Method */}
          <div>
            <label className="block text-sm font-medium mb-1">Preferred Contact Method</label>
            <div className="flex items-center gap-6 mt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4"
                  checked={contactEmail}
                  onChange={() => {
                    setContactEmail(!contactEmail);
                    if (!contactEmail) setContactPhone(false);
                  }}
                />
                Email
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4"
                  checked={contactPhone}
                  onChange={() => {
                    setContactPhone(!contactPhone);
                    if (!contactPhone) setContactEmail(false);
                  }}
                />
                Phone
              </label>
            </div>

            {contactEmail && (
              <input
                type="email"
                className="w-full border rounded-md px-3 py-2 text-sm mt-3"
                placeholder="Enter email address"
              />
            )}

            {contactPhone && (
              <input
                type="text"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full border rounded-md px-3 py-2 text-sm mt-3"
                placeholder="Enter phone number"
              />
            )}
          </div>
        </div>
      )}

      {/* DESCRIPTION WITH VOICE RECORDER */}
      <div className="relative">
        <label className="block text-sm font-medium mb-1">Describe issue</label>
        <textarea
          rows={8}
          maxLength={maxChars}
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Type here..."
          className="w-full border rounded-md px-3 py-2 text-sm resize-none"
        />
        <div className="text-xs text-gray-500 mt-1">{desc.length}/{maxChars}</div>

        {/* Voice Recorder Button */}
        <div className="absolute bottom-2 right-2 flex items-center gap-2">
          <button
            type="button"
            onClick={handleRecording}
            className={`bg-[#C07D27] text-white px-3 py-1 rounded-md text-xs`}
          >
            {isRecording ? "Stop" : "Record"}
          </button>
          {audioURL && <audio controls src={audioURL} className="w-32"></audio>}
        </div>
      </div>

      {/* UPLOAD */}
      <div>
        <label className="block text-sm font-medium mb-1">Upload any Proof</label>
        <div className="border border-dashed rounded-xl py-8 text-center">
          <div className="flex flex-col items-center gap-3">
            <Image src="/upload-icon.png" width={40} height={40} alt="Upload" />
            <p className="text-sm text-gray-600">Capture or upload an image (optional)</p>
            <button type="button" className="bg-[#C07D27] text-white text-sm px-4 py-2 rounded-md">
              Upload an image
            </button>
          </div>
        </div>
      </div>

      {/* SUBMIT BUTTON FULL WIDTH */}
      <div>
        <button className="w-full bg-[#C07D27] text-white px-6 py-2 rounded-md">Submit</button>
      </div>
    </form>
  );
}

/* ---------------------------------------------------------------- */
/* -------------------------- EMPLOYEE FORM ----------------------- */
/* ---------------------------------------------------------------- */

function EmployeeForm() {
  const [type, setType] = useState("Comment");
  const [importanceValues, setImportanceValues] = useState<string[]>([]);
  const [desc, setDesc] = useState("");

  const [contactPhone, setContactPhone] = useState(false);
  const [contactEmail, setContactEmail] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("+251");

  const [isRecording, setIsRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
  const [audioChunks, setAudioChunks] = useState<Blob[]>([]);
  const [audioURL, setAudioURL] = useState<string>("");

  const maxChars = 3500;

  const handleRecording = async () => {
    if (!isRecording) {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      setMediaRecorder(recorder);
      setAudioChunks([]);

      recorder.ondataavailable = (e) => {
        setAudioChunks((prev) => [...prev, e.data]);
      };

      recorder.onstop = () => {
        const blob = new Blob(audioChunks, { type: "audio/webm" });
        const url = URL.createObjectURL(blob);
        setAudioURL(url);
      };

      recorder.start();
      setIsRecording(true);
    } else {
      mediaRecorder?.stop();
      setIsRecording(false);
    }
  };

  return (
    <form className="mt-1 space-y-6">
      {/* ROW 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Employee Name" placeholder="Employee Name" />
        <Input label="Job Position" placeholder="Job Position" />
      </div>

      {/* ROW 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Organization Name" placeholder="Organization Name" />
        <Input label="Branch" placeholder="Branch" />
      </div>

      {/* ROW 3 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Type</label>
          <select
            className="w-full border rounded-md px-3 py-2 text-sm"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option>Comment</option>
            <option>Compliance</option>
            <option>Recommendation</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Date of Issue</label>
          <input type="date" className="w-full border rounded-md px-3 py-2 text-sm" />
        </div>
      </div>

      {/* COMMENT */}
      {type === "Comment" && <RateOrSeverity title="Rate the Service" />}

      {/* COMPLIANCE */}
      {type === "Compliance" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <RateOrSeverity title="Severity Issue" extraOptions={["Critical"]} />
          <RateOrSeverity title="Rate the Service" />
        </div>
      )}

      {/* RECOMMENDATION */}
      {type === "Recommendation" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Importance Level</label>
            <ImportanceDropdown
              selectedValues={importanceValues}
              setSelectedValues={setImportanceValues}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Preferred Contact Method</label>
            <div className="flex items-center gap-6 mt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4"
                  checked={contactEmail}
                  onChange={() => {
                    setContactEmail(!contactEmail);
                    if (!contactEmail) setContactPhone(false);
                  }}
                />
                Email
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4"
                  checked={contactPhone}
                  onChange={() => {
                    setContactPhone(!contactPhone);
                    if (!contactPhone) setContactEmail(false);
                  }}
                />
                Phone
              </label>
            </div>

            {contactEmail && (
              <input
                type="email"
                className="w-full border rounded-md px-3 py-2 text-sm mt-3"
                placeholder="Enter email address"
              />
            )}

            {contactPhone && (
              <input
                type="text"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full border rounded-md px-3 py-2 text-sm mt-3"
                placeholder="Enter phone number"
              />
            )}
          </div>
        </div>
      )}

      {/* DESCRIPTION WITH VOICE RECORDER */}
      <div className="relative">
        <label className="block text-sm font-medium mb-1">Describe issue</label>
        <textarea
          rows={8}
          maxLength={maxChars}
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Type here..."
          className="w-full border rounded-md px-3 py-2 text-sm resize-none"
        />
        <div className="text-xs text-gray-500 mt-1">{desc.length}/{maxChars}</div>

        {/* Voice Recorder Button */}
        <div className="absolute bottom-2 right-2 flex items-center gap-2">
          <button
            type="button"
            onClick={handleRecording}
            className={`bg-[#C07D27] text-white px-3 py-1 rounded-md text-xs`}
          >
            {isRecording ? "Stop" : "Record"}
          </button>
          {audioURL && <audio controls src={audioURL} className="w-32"></audio>}
        </div>
      </div>

      {/* UPLOAD */}
      <div>
        <label className="block text-sm font-medium mb-1">Upload any Proof</label>
        <div className="border border-dashed rounded-xl py-8 text-center">
          <div className="flex flex-col items-center gap-3">
            <Image src="/upload-icon.png" width={40} height={40} alt="Upload" />
            <p className="text-sm text-gray-600">Capture or upload an image (optional)</p>
            <button type="button" className="bg-[#C07D27] text-white text-sm px-4 py-2 rounded-md">
              Upload an image
            </button>
          </div>
        </div>
      </div>

      {/* SUBMIT BUTTON FULL WIDTH */}
      <div>
        <button className="w-full bg-[#C07D27] text-white px-6 py-2 rounded-md">Submit</button>
      </div>
    </form>
  );
}

/* ---------------------------------------------------------------- */
/* ------------------------ REUSABLE COMPONENTS ------------------- */
/* ---------------------------------------------------------------- */

function Input({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <input
        type="text"
        placeholder={placeholder}
        className="w-full border rounded-md px-3 py-2 text-sm"
      />
    </div>
  );
}

function RateOrSeverity({ title, extraOptions }: { title: string; extraOptions?: string[] }) {
  const base = ["Minor", "Moderate", "Major"];
  const options = extraOptions ? [...base, ...extraOptions] : base;

  const isRateService = title === "Rate the Service";

  const [selected, setSelected] = useState<string[]>([]);

  const toggleValue = (value: string) => {
    if (selected.includes(value)) {
      setSelected(selected.filter((v) => v !== value));
    } else {
      setSelected([...selected, value]);
    }
  };

  const displayedOptions = isRateService ? ["5", "4", "3", "2", "1"] : options;

  return (
    <div>
      <label className="block text-sm font-medium mb-1">{title}</label>
      <div className="flex flex-wrap gap-4 text-sm">
        {displayedOptions.map((o) => (
          <label className="flex items-center gap-1 cursor-pointer" key={o}>
            <input
              type="checkbox"
              className="w-4 h-4"
              checked={selected.includes(o)}
              onChange={() => toggleValue(o)}
            />
            {o}
          </label>
        ))}
      </div>
    </div>
  );
}

function ImportanceDropdown({ selectedValues, setSelectedValues }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleValue = (value: string) => {
    if (selectedValues.includes(value)) {
      setSelectedValues(selectedValues.filter((v) => v !== value));
    } else {
      setSelectedValues([...selectedValues, value]);
    }
  };

  return (
    <div className="relative w-full">
      <button
        type="button"
        onClick={() => setIsOpen((s) => !s)}
        className="w-full border rounded-md px-3 py-2 text-sm text-left flex items-center justify-between"
      >
        <span className="truncate">
          {selectedValues.length > 0 ? selectedValues.join(", ") : "Select Importance Level"}
        </span>
        <span className="text-xs text-gray-500">{isOpen ? "▲" : "▼"}</span>
      </button>

      {isOpen && (
        <div className="absolute z-20 w-full mt-1 border rounded-md bg-white shadow-lg max-h-60 overflow-auto">
          {IMPORTANCE_OPTIONS.map((opt) => (
            <label
              key={opt}
              className="flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-gray-50"
            >
              <input
                type="checkbox"
                checked={selectedValues.includes(opt)}
                onChange={() => toggleValue(opt)}
                className="w-4 h-4"
              />
              <span className="text-sm">{opt}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}

const IMPORTANCE_OPTIONS = [
  "5 - Very Useful",
  "4 - Useful",
  "3 - Somewhat Useful",
  "2 - Slightly Useful",
  "1 - Not Useful",
];

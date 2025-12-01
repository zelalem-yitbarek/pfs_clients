"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Navbar from "../../components/NavBar";
import Footer from "../../components/Footer";
import { Mic, Square } from "lucide-react";
import user_image from "../../../public/user_images.jpeg";

// ---------- TYPES ----------
type Rating = "Excellent" | "Good" | "Average" | "Poor";
type Importance = "Low" | "Medium" | "High" | "Very High";
type Stars = "5 star" | "4 star" | "3 star" | "2 star" | "1 star";
type Severity = "Minor" | "Moderate" | "Major" | "Critical";

// Generic toggle for checkbox arrays
const toggleListItem = <T,>(
  list: T[],
  setList: React.Dispatch<React.SetStateAction<T[]>>,
  value: T
) => {
  if (list.includes(value)) {
    setList(list.filter((i) => i !== value));
  } else {
    setList([...list, value]);
  }
};

export default function FeedbackForm() {
  // ---------- STATES ----------
  const [formType, setFormType] = useState<
    "Comment" | "Complaint" | "Recommendation"
  >("Comment");

  const [serviceType, setServiceType] = useState<
    | "Card Service"
    | "Customer Service"
    | "Branch Service"
    | "Internet Banking"
    | "Others"
    | ""
  >("");

  const [customService, setCustomService] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [importanceOpen, setImportanceOpen] = useState(false);
  const [importanceLevels, setImportanceLevels] = useState<Importance[]>([]);
  const [serviceRatings, setServiceRatings] = useState<Rating[]>([]);

  // FIXED — only ONE star (string, not array)
  const [commentRating, setCommentRating] = useState<Stars | "">("");

  const [complaintRating] = useState<Stars | "">(""); // (unused but kept)
  const [severityLevel, setSeverityLevel] = useState<Severity | "">("");
  const [followUp] = useState<"yes" | "no" | "">("");
  const [contactMethod, setContactMethod] = useState<
    "phone" | "email" | ""
  >("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadedPreview, setUploadedPreview] = useState("");

  // ---------- AUDIO REFS ----------
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState("");

  // ---------- AUDIO RECORDING ----------
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });
      streamRef.current = stream;

      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;
      audioChunksRef.current = [];

      recorder.ondataavailable = (e: BlobEvent) => {
        if (e.data.size > 0) audioChunksRef.current.push(e.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, {
          type: "audio/webm",
        });
        const url = URL.createObjectURL(blob);
        setAudioURL(url);

        streamRef.current?.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      };

      recorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error(err);
      alert("Microphone permission required.");
    }
  };

  const stopRecording = () => {
    const recorder = recorderRef.current;
    if (recorder && recorder.state !== "inactive") recorder.stop();
    setIsRecording(false);
    recorderRef.current = null;
  };

  // ---------- CLEANUP ----------
  useEffect(() => {
    return () => {
      try {
        if (
          recorderRef.current &&
          recorderRef.current.state !== "inactive"
        ) {
          recorderRef.current.stop();
        }
      } catch {}

      if (streamRef.current) {
        try {
          streamRef.current.getTracks().forEach((t) => t.stop());
        } catch {}
        streamRef.current = null;
      }

      if (audioURL) URL.revokeObjectURL(audioURL);
    };
  }, [audioURL]);

  // ---------- FILE HANDLING ----------
  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0] ?? null;
    setUploadedFile(file);

    if (file) {
      setUploadedPreview(URL.createObjectURL(file));
    } else {
      setUploadedPreview("");
    }
  };

  // ---------- FORM SUBMIT ----------
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      formType,
      service:
        serviceType === "Others" ? customService : serviceType,
      selectedDate,
      description,
      importanceLevels,
      serviceRatings,
      commentRating,
      severityLevel,
      contactMethod,
      phone,
      email,
      audioURL,
      uploadedFileName: uploadedFile?.name ?? null,
    };

    console.log(payload);
    alert("Form submitted successfully!");
  };

  const handleContactChange = (method: "phone" | "email") => {
    setContactMethod((prev) => (prev === method ? "" : method));
  };

  const showContact = true;

  // ---------- RENDER ----------
  return (
    <>
      <Navbar />

      <div className="min-h-screen flex justify-center bg-gray-100 p-4">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-lg"
        >
          {/* Profile */}
          <div className="flex flex-col items-center text-center mb-6 border rounded-xl p-6 shadow-sm">
            <Image
              src={user_image}
              alt="Profile"
              width={96}
              height={96}
              className="w-24 h-24 rounded-full"
            />
            <h2 className="text-lg font-semibold">
              Helen Guapa
            </h2>
            <p className="text-gray-600">
              Customer service
            </p>
            <p className="text-gray-600">
              Zemen Bank - Head Office
            </p>
          </div>

          {/* Type */}
          <label className="block font-medium mb-1">
            Type
          </label>
          <select
            value={formType}
            onChange={(e) =>
              setFormType(e.target.value as any)
            }
            className="w-full border p-2 rounded-lg mb-2"
          >
            <option value="Comment">Comment</option>
            <option value="Complaint">Complaint</option>
            <option value="Recommendation">
              Recommendation
            </option>
          </select>

          {/* Service */}
          <label className="block font-medium mb-1">
            Service
          </label>
          <select
            value={serviceType}
            onChange={(e) =>
              setServiceType(e.target.value as any)
            }
            className="w-full border p-2 rounded-lg mb-2"
          >
            <option value="">Select Service</option>
            <option value="Card Service">
              Card Service
            </option>
            <option value="Customer Service">
              Customer Service
            </option>
            <option value="Branch Service">
              Branch Service
            </option>
            <option value="Internet Banking">
              Internet Banking
            </option>
            <option value="Others">Others</option>
          </select>

          {serviceType === "Others" && (
            <input
              type="text"
              className="w-full border p-2 rounded-lg mb-4"
              placeholder="Enter custom service"
              value={customService}
              onChange={(e) =>
                setCustomService(e.target.value)
              }
            />
          )}

          {/* Date */}
          <label className="block font-medium mb-1">
            Date of Issue
          </label>
          <input
            type="date"
            className="w-full border p-2 rounded-lg mb-4"
            value={selectedDate}
            onChange={(e) =>
              setSelectedDate(e.target.value)
            }
          />

          {/* Recommendation Section */}
          {formType === "Recommendation" && (
            <div className="space-y-4 mb-4">
              <div className="relative">
                <label className="block font-medium mb-1">
                  Importance Level
                </label>
                <div
                  className="border p-2 rounded-lg cursor-pointer"
                  onClick={() =>
                    setImportanceOpen(!importanceOpen)
                  }
                >
                  {importanceLevels.length
                    ? importanceLevels.join(", ")
                    : "Select importance level"}
                </div>

                {importanceOpen && (
                  <div className="absolute left-0 right-0 bg-white shadow p-3 rounded-lg">
                    {[
                      "Low",
                      "Medium",
                      "High",
                      "Very High",
                    ].map((imp) => (
                      <label
                        key={imp}
                        className="flex items-center gap-2"
                      >
                        <input
                          type="checkbox"
                          checked={importanceLevels.includes(
                            imp as Importance
                          )}
                          onChange={() =>
                            toggleListItem(
                              importanceLevels,
                              setImportanceLevels,
                              imp as Importance
                            )
                          }
                        />
                        {imp}
                      </label>
                    ))}
                  </div>
                )}
              </div>

              <label className="block font-medium mb-1">
                Service Rating
              </label>
              <div className="flex flex-wrap gap-3">
                {[
                  "Excellent",
                  "Good",
                  "Average",
                  "Poor",
                ].map((rate) => (
                  <label
                    key={rate}
                    className="flex items-center gap-2"
                  >
                    <input
                      type="checkbox"
                      checked={serviceRatings.includes(
                        rate as Rating
                      )}
                      onChange={() =>
                        toggleListItem(
                          serviceRatings,
                          setServiceRatings,
                          rate as Rating
                        )
                      }
                    />
                    {rate}
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Complaint Severity */}
          {formType === "Complaint" && (
            <div className="mb-4">
              <label className="block font-medium mb-1">
                Severity Level
              </label>
              <div className="flex flex-wrap gap-3">
                {[
                  "Minor",
                  "Moderate",
                  "Major",
                  "Critical",
                ].map((s) => (
                  <label
                    key={s}
                    className="flex items-center gap-2"
                  >
                    <input
                      type="radio"
                      name="severity"
                      checked={
                        severityLevel === (s as Severity)
                      }
                      onChange={() =>
                        setSeverityLevel(s as Severity)
                      }
                    />
                    {s}
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Description + Audio */}
          <label className="block font-medium mb-1">
            Describe the Issue
          </label>
          <div className="relative mb-3">
            <textarea
              className="w-full border p-3 pr-12 rounded-lg h-28 resize-none"
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              placeholder="Type here..."
            />

            {!isRecording ? (
              <button
                type="button"
                onClick={startRecording}
                className="absolute bottom-3 right-3"
              >
                <Mic className="text-red-600 w-6 h-6" />
              </button>
            ) : (
              <button
                type="button"
                onClick={stopRecording}
                className="absolute bottom-3 right-3"
              >
                <Square className="text-gray-700 w-6 h-6" />
              </button>
            )}
          </div>

          {audioURL && (
            <audio
              controls
              src={audioURL}
              className="w-full mb-3"
            />
          )}

          {/* ✅ FIXED COMMENT RATING */}
          {formType === "Comment" && (
            <>
              <label className="block font-medium mb-1">
                Rate the Service
              </label>
              <div className="flex flex-wrap gap-3 mb-4">
                {[
                  "5 star",
                  "4 star",
                  "3 star",
                  "2 star",
                  "1 star",
                ].map((s) => (
                  <label
                    key={s}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="commentRating"
                      checked={
                        commentRating === (s as Stars)
                      }
                      onChange={() =>
                        setCommentRating(s as Stars)
                      }
                    />
                    {s}
                  </label>
                ))}
              </div>
            </>
          )}

          {/* Contact Method */}
          {showContact && (
            <>
              <label className="block font-medium mb-1">
                Preferred Contact Method
              </label>

              <div className="flex gap-6 mb-3">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={contactMethod === "phone"}
                    onChange={() =>
                      handleContactChange("phone")
                    }
                  />
                  Phone
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={contactMethod === "email"}
                    onChange={() =>
                      handleContactChange("email")
                    }
                  />
                  Email
                </label>
              </div>

              {contactMethod === "phone" && (
                <input
                  className="w-full border p-2 rounded-lg mb-4"
                  placeholder="Phone number"
                  onChange={(e) =>
                    setPhone(e.target.value)
                  }
                />
              )}

              {contactMethod === "email" && (
                <input
                  type="email"
                  className="w-full border p-2 rounded-lg mb-4"
                  placeholder="Email address"
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                />
              )}
            </>
          )}

          {/* Upload */}
          <label className="block font-medium mb-1">
            Upload Proof
          </label>
          <div className="border-2 border-dashed rounded-xl p-4 text-center mb-4">
            <p className="text-gray-500 mb-2">
              Upload an image
            </p>

            <input
              type="file"
              accept="image/*"
              id="proof"
              className="hidden"
              onChange={handleFileChange}
            />

            <label
              htmlFor="proof"
              className="bg-amber-700 text-white px-4 py-2 rounded-lg cursor-pointer"
            >
              Upload
            </label>

            {uploadedPreview && (
              <img
                src={uploadedPreview}
                className="mt-3 max-h-40 object-contain mx-auto rounded"
              />
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-amber-700 text-white py-2 rounded-lg"
          >
            Submit
          </button>
        </form>
      </div>

      <Footer />
    </>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import user_image from "../../../public/user_images.jpeg";
import Navbar from "../../components/NavBar";
import Footer from "../../components/Footer";
import { Mic, Square } from "lucide-react";

export default function FeedbackForm() {
  const [selectedDate, setSelectedDate] = useState("");
  const [contactMethod, setContactMethod] = useState("");
  const [formType, setFormType] = useState("Comment");

  const [importanceOpen, setImportanceOpen] = useState(false);
  const [importanceLevels, setImportanceLevels] = useState([]);

  const [serviceRatings, setServiceRatings] = useState([]);
  const [followUp, setFollowUp] = useState("");

  // Voice Recorder States
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState("");
  const [recorder, setRecorder] = useState(null);

  const handleCheckboxList = (list, setList, value) => {
    if (list.includes(value)) {
      setList(list.filter((item) => item !== value));
    } else {
      setList([...list, value]);
    }
  };

  const handleContactChange = (method) => {
    setContactMethod(method);
  };

  // Start Recording
  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mediaRecorder = new MediaRecorder(stream);
    const audioChunks = [];

    mediaRecorder.ondataavailable = (e) => {
      audioChunks.push(e.data);
    };

    mediaRecorder.onstop = () => {
      const blob = new Blob(audioChunks, { type: "audio/mp3" });
      const url = URL.createObjectURL(blob);
      setAudioURL(url);
    };

    mediaRecorder.start();
    setRecorder(mediaRecorder);
    setIsRecording(true);
  };

  // Stop Recording
  const stopRecording = () => {
    recorder.stop();
    setIsRecording(false);
  };

  const showContact = ["Comment", "Recommendation", "Complaint"].includes(formType);

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex justify-center bg-gray-100 p-4">
        <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-lg text-base">

          {/* Profile Card */}
          <div className="flex flex-col items-center text-center mb-6 border rounded-xl p-6 shadow-sm">
            <Image
              src={user_image}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover mb-3"
            />
            <h2 className="text-lg font-semibold">Helen Guapa</h2>
            <p className="text-gray-600">Customer service</p>
            <p className="text-gray-600">Zemen Bank</p>
            <p className="text-gray-600">Head Office</p>
          </div>

          {/* Type */}
          <label className="block font-medium mb-1">Type</label>
          <select
            className="w-full border rounded-lg p-2 mb-4"
            value={formType}
            onChange={(e) => setFormType(e.target.value)}
          >
            <option>Comment</option>
            <option>Complaint</option>
            <option>Recommendation</option>
          </select>

          {/* Date */}
          <div className="mb-4">
            <label className="block font-medium mb-1">Date of Issue</label>
            <input
              type="date"
              className="w-full border rounded-lg p-2"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>

          {/* Recommendation Section */}
          {formType === "Recommendation" && (
            <div className="space-y-4">

              {/* Importance Level */}
              <div className="relative">
                <label className="block font-medium mb-1">Importance Level</label>
                <div
                  className="w-full border rounded-lg p-2 cursor-pointer"
                  onClick={() => setImportanceOpen(!importanceOpen)}
                >
                  {importanceLevels.length === 0
                    ? "Select importance level"
                    : importanceLevels.join(", ")}
                </div>

                {importanceOpen && (
                  <div className="absolute left-0 right-0 border bg-white rounded-lg p-3 mt-1 shadow z-20">
                    {["Low", "Medium", "High", "Very High"].map((imp) => (
                      <label key={imp} className="flex items-center gap-2 py-1">
                        <input
                          type="checkbox"
                          checked={importanceLevels.includes(imp)}
                          onChange={() =>
                            handleCheckboxList(importanceLevels, setImportanceLevels, imp)
                          }
                        />
                        {imp}
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Service Rating */}
              <div>
                <label className="block font-medium mb-1">Service Rating</label>
                <div className="flex flex-wrap gap-3 p-1 rounded-lg">
                  {["Excellent", "Good", "Average", "Poor"].map((rate) => (
                    <label key={rate} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={serviceRatings.includes(rate)}
                        onChange={() =>
                          handleCheckboxList(serviceRatings, setServiceRatings, rate)
                        }
                      />
                      {rate}
                    </label>
                  ))}
                </div>
              </div>

              {/* Follow-up */}
              <div>
                <label className="block font-medium mb-1">Need Follow-up?</label>
                <div className="flex gap-6 p-1 rounded-lg">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={followUp === "yes"}
                      onChange={() => setFollowUp(followUp === "yes" ? "" : "yes")}
                    />
                    Yes
                  </label>

                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={followUp === "no"}
                      onChange={() => setFollowUp(followUp === "no" ? "" : "no")}
                    />
                    No
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Complaint Severity */}
          {formType === "Complaint" && (
            <div className="mb-4">
              <label className="block font-medium mb-1">Severity Issue</label>
              <div className="flex flex-wrap gap-3">
                {["Minor", "Moderate", "Major", "Critical"].map((level) => (
                  <label key={level} className="flex items-center gap-2">
                    <input type="checkbox" />
                    {level}
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Description + Voice Recorder */}
          <div className="relative mb-6">
            <label className="block font-medium mb-1">Describe issue</label>

            <textarea
              className="w-full border rounded-lg p-2 h-28 resize-none"
              placeholder="Type issue here please"
            />

            {/* Recorder Button at bottom-right */}
            <div className="absolute bottom-2 right-2">
              {!isRecording ? (
                <button onClick={startRecording} className="p-1">
                  <Mic className="w-6 h-6 text-red-600" />
                </button>
              ) : (
                <button onClick={stopRecording} className="p-1">
                  <Square className="w-6 h-6 text-gray-700" />
                </button>
              )}
            </div>

            {audioURL && (
              <audio controls src={audioURL} className="w-full mt-2"></audio>
            )}
          </div>

          {/* Rating for Comment */}
          {formType === "Comment" && (
            <>
              <label className="block font-medium mb-2">Rate the service</label>
              <div className="flex flex-wrap gap-4 mb-4">
                {["5 star", "4 star", "3 star", "2 star", "1 star"].map((s) => (
                  <label key={s} className="flex items-center gap-2">
                    <input type="checkbox" />
                    {s}
                  </label>
                ))}
              </div>
            </>
          )}

          {/* Rating for Complaint */}
          {formType === "Complaint" && (
            <>
              <label className="block font-medium mb-2">Rate the service</label>
              <div className="flex flex-wrap gap-4 mb-4">
                {["5 star", "4 star", "3 star", "2 star", "1 star"].map((s) => (
                  <label key={s} className="flex items-center gap-2">
                    <input type="radio" name="rating" />
                    {s}
                  </label>
                ))}
              </div>
            </>
          )}

          {/* Contact Method */}
          {showContact && (
            <>
              <label className="block font-medium mb-1">Preferred Contact Method</label>

              <div className="flex gap-6 mb-3">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={contactMethod === "phone"}
                    onChange={() =>
                      handleContactChange(contactMethod === "phone" ? "" : "phone")
                    }
                  />
                  By Phone
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={contactMethod === "email"}
                    onChange={() =>
                      handleContactChange(contactMethod === "email" ? "" : "email")
                    }
                  />
                  By Email
                </label>
              </div>

              {contactMethod === "phone" && (
                <div className="mb-4">
                  <label className="block font-medium mb-1">Phone Number</label>
                  <input
                    type="text"
                    className="w-full border rounded-lg p-2"
                    placeholder="Enter phone number"
                  />
                </div>
              )}

              {contactMethod === "email" && (
                <div className="mb-4">
                  <label className="block font-medium mb-1">Email Address</label>
                  <input
                    type="email"
                    className="w-full border rounded-lg p-2"
                    placeholder="Enter email address"
                  />
                </div>
              )}
            </>
          )}

          {/* Upload Box */}
          <label className="block font-medium mb-1">Upload any Proof</label>
          <div className="border-2 border-dashed rounded-xl p-6 flex flex-col items-center text-center mb-6">
            <p className="text-gray-500 mb-3">
              Capture the image <br /> or Upload an image
            </p>

            <input type="file" accept="image/*" id="proofUpload" className="hidden" />

            <label
              htmlFor="proofUpload"
              className="bg-amber-700 text-white px-4 py-2 rounded-lg cursor-pointer"
            >
              Upload an image
            </label>
          </div>

          {/* Submit */}
          <button className="w-full bg-amber-700 text-white py-2 rounded-lg font-medium">
            Submit
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
}

import { useState } from "react";
import { collegeDepartments, shsStrands } from "../data/auditionConfig";

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10MB, matches the original form's limit

const initialState = {
  fullName: "",
  studentLevel: "", // "college" | "shs"
  department: "",
  othersDepartment: "",
  programSection: "",
  ubMail: "",
  address: "",
  phone: "",
  fbLink: "",
};

const inputClasses =
  "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 focus:border-brand-primary focus:outline-none focus:ring-1 focus:ring-brand-primary";

// Reads a File and resolves to its base64 payload (without the data: URL prefix)
// plus its mime type, so the Apps Script backend can rebuild the file on Drive.
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const [, base64] = reader.result.split(",");
      resolve({ base64, mimeType: file.type, fileName: file.name });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function FormCard({ step, title, children }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white/70 p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="bg-brand-primary flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white">
          {step}
        </span>
        <h4 className="font-semibold text-gray-800">{title}</h4>
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

export default function AuditionForm() {
  const [form, setForm] = useState(initialState);
  const [screenshot, setScreenshot] = useState(null);
  const [screenshotPreview, setScreenshotPreview] = useState(null);
  const [fileError, setFileError] = useState("");
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState("");

  const appsScriptUrl = import.meta.env.VITE_APPS_SCRIPT_URL;

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function selectStudentLevel(level) {
    setForm((prev) => ({ ...prev, studentLevel: level, department: "", othersDepartment: "" }));
  }

  function selectDepartment(dept) {
    setForm((prev) => ({ ...prev, department: prev.department === dept ? "" : dept }));
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    setFileError("");
    setScreenshot(null);
    setScreenshotPreview(null);
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setFileError("Please upload an image file.");
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setFileError("Image must be 10MB or smaller.");
      return;
    }
    setScreenshot(file);
    setScreenshotPreview(URL.createObjectURL(file));
  }

  const departmentSelected = form.department !== "" || form.othersDepartment.trim() !== "";

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMessage("");

    if (!form.studentLevel) {
      setErrorMessage("Please select whether you're a College or Senior High School student.");
      return;
    }
    if (!departmentSelected) {
      setErrorMessage(
        form.studentLevel === "college"
          ? "Please select your College Department."
          : "Please select your Strand."
      );
      return;
    }
    if (!screenshot) {
      setErrorMessage("Please upload a screenshot of your Facebook account/Messenger.");
      return;
    }
    if (!appsScriptUrl) {
      setErrorMessage(
        "The audition form isn't connected to a backend yet (VITE_APPS_SCRIPT_URL is not set)."
      );
      return;
    }

    setStatus("submitting");
    try {
      const { base64, mimeType, fileName } = await fileToBase64(screenshot);

      const payload = {
        fullName: form.fullName,
        studentLevel: form.studentLevel,
        department: form.department,
        othersDepartment: form.othersDepartment,
        programSection: form.programSection,
        ubMail: form.ubMail,
        address: form.address,
        phone: form.phone,
        fbLink: form.fbLink,
        screenshot: { base64, mimeType, fileName },
      };

      const res = await fetch(appsScriptUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error(`Server responded with ${res.status}`);

      setStatus("success");
      setForm(initialState);
      setScreenshot(null);
      setScreenshotPreview(null);
    } catch (err) {
      setStatus("error");
      setErrorMessage(err.message || "Something went wrong submitting the form.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-green-300 bg-green-50 p-8 text-center text-green-800">
        <p className="text-lg font-semibold">Thank you for signing up! 🎶</p>
        <p className="mt-1 text-sm">
          We've received your audition sign-up. See you at the audition!
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <FormCard step={1} title="Personal & Academic Info">
        <div>
          <label className="block text-sm font-semibold" htmlFor="fullName">
            Full Name (First Name, Middle Initial, Last Name) <span className="text-red-600">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            className={inputClasses}
          />
        </div>

        <fieldset>
          <legend className="text-sm font-semibold">
            Are you a College or Senior High School (SHS) student?{" "}
            <span className="text-red-600">*</span>
          </legend>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => selectStudentLevel("college")}
              aria-pressed={form.studentLevel === "college"}
              className={`rounded-lg border px-4 py-3 text-sm font-semibold transition-colors ${
                form.studentLevel === "college"
                  ? "bg-brand-primary border-brand-primary text-white"
                  : "border-gray-300 text-gray-700 hover:border-brand-primary"
              }`}
            >
              College
            </button>
            <button
              type="button"
              onClick={() => selectStudentLevel("shs")}
              aria-pressed={form.studentLevel === "shs"}
              className={`rounded-lg border px-4 py-3 text-sm font-semibold transition-colors ${
                form.studentLevel === "shs"
                  ? "bg-brand-primary border-brand-primary text-white"
                  : "border-gray-300 text-gray-700 hover:border-brand-primary"
              }`}
            >
              Senior High School
            </button>
          </div>
        </fieldset>

        {form.studentLevel && (
          <>
            <fieldset>
              <legend className="text-sm font-semibold">
                {form.studentLevel === "college" ? "College Department" : "Strand"}{" "}
                <span className="text-red-600">*</span>
              </legend>
              <p className="text-xs text-gray-500">Tap the one that applies.</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {(form.studentLevel === "college" ? collegeDepartments : shsStrands).map(
                  (dept) => {
                    const selected = form.department === dept;
                    return (
                      <button
                        key={dept}
                        type="button"
                        onClick={() => selectDepartment(dept)}
                        aria-pressed={selected}
                        className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                          selected
                            ? "bg-brand-primary border-brand-primary text-white"
                            : "border-gray-300 text-gray-700 hover:border-brand-primary"
                        }`}
                      >
                        {dept}
                      </button>
                    );
                  }
                )}
              </div>
              <div className="mt-3">
                <label className="flex items-center gap-2 text-sm" htmlFor="othersDepartment">
                  Others:
                  <input
                    id="othersDepartment"
                    type="text"
                    value={form.othersDepartment}
                    onChange={(e) => updateField("othersDepartment", e.target.value)}
                    className="flex-1 rounded-lg border border-gray-300 bg-white px-2 py-1 focus:border-brand-primary focus:outline-none"
                  />
                </label>
              </div>
            </fieldset>

            <div>
              <label className="block text-sm font-semibold" htmlFor="programSection">
                {form.studentLevel === "college" ? "Program and Section" : "Grade Level and Section"}{" "}
                <span className="text-red-600">*</span>
              </label>
              <input
                id="programSection"
                type="text"
                required
                value={form.programSection}
                onChange={(e) => updateField("programSection", e.target.value)}
                placeholder={
                  form.studentLevel === "college" ? "e.g. AB Communication 1-1" : "e.g. Grade 11 - STEM A"
                }
                className={inputClasses}
              />
            </div>
          </>
        )}
      </FormCard>

      <FormCard step={2} title="Contact Details">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-semibold" htmlFor="ubMail">
              UB Mail <span className="text-red-600">*</span>
            </label>
            <input
              id="ubMail"
              type="email"
              required
              value={form.ubMail}
              onChange={(e) => updateField("ubMail", e.target.value)}
              className={inputClasses}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold" htmlFor="phone">
              Active Phone Number <span className="text-red-600">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              required
              value={form.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              className={inputClasses}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold" htmlFor="address">
            Complete Address <span className="text-red-600">*</span>
          </label>
          <p className="text-xs text-gray-500">
            If you are currently staying in a dorm, please provide your complete address.
          </p>
          <input
            id="address"
            type="text"
            required
            value={form.address}
            onChange={(e) => updateField("address", e.target.value)}
            className={inputClasses}
          />
        </div>
      </FormCard>

      <FormCard step={3} title="Verification">
        <div>
          <label className="block text-sm font-semibold" htmlFor="fbLink">
            Active Facebook account link/Messenger <span className="text-red-600">*</span>
          </label>
          <input
            id="fbLink"
            type="text"
            required
            value={form.fbLink}
            onChange={(e) => updateField("fbLink", e.target.value)}
            className={inputClasses}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold" htmlFor="screenshot">
            Screenshot of your Facebook account/Messenger <span className="text-red-600">*</span>
          </label>
          <p className="text-xs text-gray-500">
            This is to make communication easier and faster. Max 10MB image.
          </p>
          <label
            htmlFor="screenshot"
            className="mt-2 flex cursor-pointer items-center gap-4 rounded-lg border border-dashed border-gray-300 p-4 hover:border-brand-primary"
          >
            {screenshotPreview ? (
              <img
                src={screenshotPreview}
                alt="Selected screenshot preview"
                className="h-16 w-16 rounded object-cover"
              />
            ) : (
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded bg-gray-100 text-2xl">
                📎
              </div>
            )}
            <div className="text-sm">
              <span className="text-brand-primary font-semibold">Click to upload</span>{" "}
              <span className="text-gray-600">a screenshot image</span>
              {screenshot && <p className="mt-0.5 text-gray-500">{screenshot.name}</p>}
            </div>
            <input
              id="screenshot"
              type="file"
              accept="image/*"
              required
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
          {fileError && <p className="mt-1 text-sm text-red-600">{fileError}</p>}
        </div>
      </FormCard>

      {errorMessage && (
        <div className="rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">
          {errorMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="bg-brand-primary w-full rounded-lg px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50 sm:w-auto"
      >
        {status === "submitting" ? "Submitting..." : "Submit Sign-Up"}
      </button>
    </form>
  );
}

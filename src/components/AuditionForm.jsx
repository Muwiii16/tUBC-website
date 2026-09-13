import { useState } from "react";
import { collegeDepartments } from "../data/auditionConfig";

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10MB, matches the original form's limit

const initialState = {
  fullName: "",
  departments: [],
  othersDepartment: "",
  programSection: "",
  ubMail: "",
  address: "",
  phone: "",
  fbLink: "",
};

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

export default function AuditionForm() {
  const [form, setForm] = useState(initialState);
  const [screenshot, setScreenshot] = useState(null);
  const [fileError, setFileError] = useState("");
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState("");

  const appsScriptUrl = import.meta.env.VITE_APPS_SCRIPT_URL;

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function toggleDepartment(dept) {
    setForm((prev) => {
      const isSelected = prev.departments.includes(dept);
      return {
        ...prev,
        departments: isSelected
          ? prev.departments.filter((d) => d !== dept)
          : [...prev.departments, dept],
      };
    });
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    setFileError("");
    setScreenshot(null);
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
  }

  const departmentSelected = form.departments.length > 0 || form.othersDepartment.trim() !== "";

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMessage("");

    if (!departmentSelected) {
      setErrorMessage("Please select at least one College Department/Strand.");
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
        departments: form.departments,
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
    } catch (err) {
      setStatus("error");
      setErrorMessage(err.message || "Something went wrong submitting the form.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-lg border border-green-300 bg-green-50 p-6 text-green-800">
        <p className="font-semibold">Thank you for signing up!</p>
        <p className="mt-1 text-sm">
          We've received your audition sign-up. See you at the audition!
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block font-semibold" htmlFor="fullName">
          Full Name (First Name, Middle Initial, Last Name) <span className="text-red-600">*</span>
        </label>
        <input
          id="fullName"
          type="text"
          required
          value={form.fullName}
          onChange={(e) => updateField("fullName", e.target.value)}
          className="mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:border-brand-primary focus:outline-none"
        />
      </div>

      <fieldset>
        <legend className="font-semibold">
          College Department/Strand (for SHS students only) <span className="text-red-600">*</span>
        </legend>
        <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {collegeDepartments.map((dept) => (
            <label key={dept} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.departments.includes(dept)}
                onChange={() => toggleDepartment(dept)}
                className="h-4 w-4"
              />
              {dept}
            </label>
          ))}
        </div>
        <div className="mt-2">
          <label className="flex items-center gap-2 text-sm">
            Others:
            <input
              type="text"
              value={form.othersDepartment}
              onChange={(e) => updateField("othersDepartment", e.target.value)}
              className="flex-1 rounded border border-gray-300 px-2 py-1"
            />
          </label>
        </div>
      </fieldset>

      <div>
        <label className="block font-semibold" htmlFor="programSection">
          Program and Section (ex. AB Communication 1-1) <span className="text-red-600">*</span>
        </label>
        <input
          id="programSection"
          type="text"
          required
          value={form.programSection}
          onChange={(e) => updateField("programSection", e.target.value)}
          className="mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:border-brand-primary focus:outline-none"
        />
      </div>

      <div>
        <label className="block font-semibold" htmlFor="ubMail">
          UB Mail <span className="text-red-600">*</span>
        </label>
        <input
          id="ubMail"
          type="email"
          required
          value={form.ubMail}
          onChange={(e) => updateField("ubMail", e.target.value)}
          className="mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:border-brand-primary focus:outline-none"
        />
      </div>

      <div>
        <label className="block font-semibold" htmlFor="address">
          Complete Address <span className="text-red-600">*</span>
        </label>
        <p className="text-sm text-gray-600">
          If you are currently staying in a dorm, please provide your complete address.
        </p>
        <input
          id="address"
          type="text"
          required
          value={form.address}
          onChange={(e) => updateField("address", e.target.value)}
          className="mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:border-brand-primary focus:outline-none"
        />
      </div>

      <div>
        <label className="block font-semibold" htmlFor="phone">
          Active Phone Number <span className="text-red-600">*</span>
        </label>
        <input
          id="phone"
          type="tel"
          required
          value={form.phone}
          onChange={(e) => updateField("phone", e.target.value)}
          className="mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:border-brand-primary focus:outline-none"
        />
      </div>

      <div>
        <label className="block font-semibold" htmlFor="fbLink">
          Active Facebook account link/Messenger <span className="text-red-600">*</span>
        </label>
        <input
          id="fbLink"
          type="text"
          required
          value={form.fbLink}
          onChange={(e) => updateField("fbLink", e.target.value)}
          className="mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:border-brand-primary focus:outline-none"
        />
      </div>

      <div>
        <label className="block font-semibold" htmlFor="screenshot">
          Screenshot of your Facebook account/Messenger <span className="text-red-600">*</span>
        </label>
        <p className="text-sm text-gray-600">
          This is to make communication easier and faster. Max 10MB image.
        </p>
        <input
          id="screenshot"
          type="file"
          accept="image/*"
          required
          onChange={handleFileChange}
          className="mt-1"
        />
        {screenshot && (
          <p className="mt-1 text-sm text-green-700">Selected: {screenshot.name}</p>
        )}
        {fileError && <p className="mt-1 text-sm text-red-600">{fileError}</p>}
      </div>

      {errorMessage && (
        <div className="rounded border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">
          {errorMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="bg-brand-primary rounded px-6 py-2 font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {status === "submitting" ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}

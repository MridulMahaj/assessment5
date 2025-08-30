import React, { useState } from "react";
import Step1 from "./steps/Step1_Describe";
import Step2 from "./steps/Step2_Location";
import Step3 from "./steps/Step3_Upload";
import Step4 from "./steps/Step4_Review";

const initialData = {
  description: "",
  location: "",
  files: [],
};

export default function OutageForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(initialData);

  const next = () => setStep((s) => s + 1);
  const prev = () => setStep((s) => s - 1);
  const update = (data) => setFormData((prev) => ({ ...prev, ...data }));

  const steps = {
    1: <Step1 data={formData} update={update} next={next} />,
    2: <Step2 data={formData} update={update} next={next} prev={prev} />,
    3: <Step3 data={formData} update={update} next={next} prev={prev} />,
    4: <Step4 data={formData} prev={prev} />,
  };

  return <div>{steps[step]}</div>;
}

import React, { useState } from "react";

interface SitecoreField {
  value: string;
}

interface UserProfileFormProps {
  fields: {
    nameLabel: SitecoreField;
    emailLabel: SitecoreField;
    ageLabel: SitecoreField;
    countryLabel: SitecoreField;
    extraDetailsLabel: SitecoreField;
    showExtraLabel: SitecoreField;
    submitButtonLabel: SitecoreField;
  };
  onSubmit: (data: any) => void;
}

const UserProfileForm: React.FC<UserProfileFormProps> = ({ fields, onSubmit }) => {
  const [showExtra, setShowExtra] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    country: "",
    extra: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert("Name and Email required!");
      return;
    }
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>{fields.nameLabel.value}</label>
      <input name="name" placeholder="Enter name" onChange={handleChange} />

      <label>{fields.emailLabel.value}</label>
      <input name="email" placeholder="Enter email" onChange={handleChange} />

      <label>{fields.ageLabel.value}</label>
      <input name="age" placeholder="Enter age" onChange={handleChange} />

      <label>{fields.countryLabel.value}</label>
      <input name="country" placeholder="Enter country" onChange={handleChange} />

      <label>
        <input
          type="checkbox"
          onChange={() => setShowExtra(!showExtra)}
        />
        {fields.showExtraLabel.value}
      </label>

      {showExtra && (
        <>
          <label>{fields.extraDetailsLabel.value}</label>
          <input name="extra" placeholder="Enter extra details" onChange={handleChange} />
        </>
      )}

      <button type="submit">{fields.submitButtonLabel.value}</button>
    </form>
  );
};

export default UserProfileForm;

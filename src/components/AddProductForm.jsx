'use client';
import { useState } from 'react';

export default function AddFurnitureProductForm() {
  const [form, setForm] = useState({
    itemNumber: '',
    itemName: '',
    category: '',
    scheme: '',
    areaName: 'Guestroom',
    dimensions: '',
    materialFinish: '',
    upholstery: '',
    color: '',
    abrasion: '',
    seatHeight: '',
    seatDepth: '',
    armHeight: '',
    cushionContent: '',
    notes: '',
    required: false,
    images: [],
    vendors: [{ name: '', contact: '', email: '', phone: '' }],
    attributes: [],
  });

  const [imageFiles, setImageFiles] = useState([]);
  const [uploading, setUploading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleVendorChange = (index, e) => {
    const updated = [...form.vendors];
    updated[index][e.target.name] = e.target.value;
    setForm({ ...form, vendors: updated });
  };

  const addVendor = () => {
    setForm({ ...form, vendors: [...form.vendors, { name: '', contact: '', email: '', phone: '' }] });
  };

  const handleAttributeChange = (index, e) => {
    const updated = [...form.attributes];
    updated[index][e.target.name] = e.target.value;
    setForm({ ...form, attributes: updated });
  };

  const addAttribute = () => {
    setForm({ ...form, attributes: [...form.attributes, { label: '', value: '' }] });
  };

  const handleImageUpload = async () => {
    setUploading(true);
    const urls = [];

    for (const file of imageFiles) {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const result = await res.json();
      if (res.ok) urls.push(result.url);
      else alert(`Error uploading ${file.name}: ${result.error}`);
    }

    setForm((prev) => ({ ...prev, images: urls }));
    setUploading(false);
    alert('Images uploaded successfully!');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.images.length === 0) {
      alert('Please upload at least one image.');
      return;
    }

    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (res.ok) {
      alert('Product added!');
      // Optional: resetForm()
    } else {
      alert('Error: ' + data.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 bg-white shadow max-w-xl">
      <input name="itemNumber" placeholder="Item Number" onChange={handleChange} required />
      <input name="itemName" placeholder="Item Name" onChange={handleChange} required />
      <input name="scheme" placeholder="Scheme (e.g., Kinetic)" onChange={handleChange} />
      <select name="category" onChange={handleChange} required>
        <option value="">Select Category</option>
        {["Seating", "Lighting", "Casegoods", "Window Treatment", "Art", "Mirrors", "Bed Sets", "Equipment"].map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      <input type="file" multiple onChange={(e) => setImageFiles([...e.target.files])} accept="image/*" />
      <button type="button" onClick={handleImageUpload} disabled={uploading}>
        {uploading ? 'Uploading...' : 'Upload Images'}
      </button>
      {form.images.length > 0 && (
        <div className="flex gap-2 flex-wrap mt-2">
          {form.images.map((url, i) => (
            <img key={i} src={url} alt={`Image ${i}`} className="w-24 h-24 object-cover" />
          ))}
        </div>
      )}

      <input name="areaName" placeholder="Area Name" value={form.areaName} onChange={handleChange} />
      <input name="dimensions" placeholder="Dimensions" onChange={handleChange} />
      <input name="materialFinish" placeholder="Material Finish" onChange={handleChange} />
      <input name="upholstery" placeholder="Upholstery" onChange={handleChange} />
      <input name="color" placeholder="Color" onChange={handleChange} />
      <input name="abrasion" placeholder="Abrasion (e.g., 60,000 DR)" onChange={handleChange} />
      <input name="seatHeight" placeholder="Seat Height" onChange={handleChange} />
      <input name="seatDepth" placeholder="Seat Depth" onChange={handleChange} />
      <input name="armHeight" placeholder="Arm Height" onChange={handleChange} />
      <input name="cushionContent" placeholder="Cushion Content" onChange={handleChange} />
      <textarea name="notes" placeholder="Notes" onChange={handleChange} />
      <label className="flex items-center gap-2">
        <input type="checkbox" name="required" onChange={handleChange} />
        Mark as Required
      </label>

      <h3>Vendors</h3>
      {form.vendors.map((vendor, index) => (
        <div key={index} className="border p-2 mb-2">
          <input name="name" placeholder="Vendor Name" value={vendor.name} onChange={(e) => handleVendorChange(index, e)} />
          <input name="contact" placeholder="Contact" value={vendor.contact} onChange={(e) => handleVendorChange(index, e)} />
          <input name="email" placeholder="Email" value={vendor.email} onChange={(e) => handleVendorChange(index, e)} />
          <input name="phone" placeholder="Phone" value={vendor.phone} onChange={(e) => handleVendorChange(index, e)} />
        </div>
      ))}
      <button type="button" onClick={addVendor}>+ Add Vendor</button>

      <h3>Custom Attributes</h3>
      {form.attributes.map((attr, index) => (
        <div key={index} className="flex gap-2 mb-2">
          <input name="label" placeholder="Label" value={attr.label} onChange={(e) => handleAttributeChange(index, e)} />
          <input name="value" placeholder="Value" value={attr.value} onChange={(e) => handleAttributeChange(index, e)} />
        </div>
      ))}
      <button type="button" onClick={addAttribute}>+ Add Attribute</button>

      <button type="submit">Add Product</button>
    </form>
  );
}

"use client";
import { useState } from "react";
import { Collapse } from "react-bootstrap";

const CheckBox = () => {
  const [open, setOpen] = useState(false);

  // Step 1: Track checkbox state using useState
  const [checkboxes, setCheckboxes] = useState({
    checkboxA: false,
    checkboxB: false,
  });

  // Step 2: Handle toggle
  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setCheckboxes(prev => ({
      ...prev,
      [name]: checked
    }));
  };

  // Optional: Print the current values
  console.log("Checkbox Values:", checkboxes);

  return (
    <div>
      <h3 className="text-center text-primary">Practice of checkbox!</h3>
      <button onClick={() => setOpen(!open)} aria-controls="opens" aria-expanded={true}>Click</button>

      <Collapse in={open}>
        <div id="opens">
          <label style={{ display: 'flex' }}>
            <input
              type="checkbox"
              name="checkboxA"
              checked={checkboxes.checkboxA}
              onChange={handleCheckboxChange}
            />
            <p style={{ marginLeft: '20px', marginTop: '20px' }}>Enter 1</p>
          </label><br />

          <label style={{ display: 'flex' }}>
            <input
              type="checkbox"
              name="checkboxB"
              checked={checkboxes.checkboxB}
              onChange={handleCheckboxChange}
            />
            <p style={{ marginLeft: '20px', marginTop: '20px' }}>Enter 2</p>
          </label>
        </div>
      </Collapse>
    </div>
  );
};

export default CheckBox;

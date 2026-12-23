
import React, { useState } from 'react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

function App() {
  const [listQuill, setListQuill] = useState([
    { id: Date.now(), value: '' }
  ]);

  // Thêm React Quill
  const addQuill = () => {
    setListQuill(prev => [
      ...prev,
      { id: Date.now() + Math.random(), value: '' }
    ]);
  };

  // Cập nhật nội dung từng ô
  const updateQuill = (id, value) => {
    setListQuill(prev =>
      prev.map(item =>
        item.id === id ? { ...item, value } : item
      )
    );
  };

  // Xóa React Quill
  const deleteQuill = (id) => {
    setListQuill(prev =>
      prev.filter(item => item.id !== id)
    );
  };

  return (
    <div>
      <button type="button" onClick={addQuill}>
        + Thêm nội dung
      </button>

      {listQuill.map((item, index) => (
        <div key={item.id} style={{ marginTop: 20 }}>
          <h3>Nội dung {index + 1}</h3>

          <ReactQuill
            theme="snow"
            value={item.value}
            onChange={(value) =>
              updateQuill(item.id, value)
            }
          />

          <button
            type="button"
            onClick={() => deleteQuill(item.id)}
          >
            Xóa
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;

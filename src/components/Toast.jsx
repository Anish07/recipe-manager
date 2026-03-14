import React from 'react';

export default function Toast({ message }) {
  return (
    <div className="toast toast-success">
      {message}
    </div>
  );
}

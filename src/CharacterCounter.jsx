

import React, {useState} from 'react';

function CharacterCounter(){
const MAX = 200;
const [text,setText] = useState("");

function handleChange(e) {
    const value = e.target.value;
    if(value.length <= MAX){
        setText(value);
    }
}
  return (
    <div>
      <h3>Character Counter</h3>
      <textarea 
      value={text}
      onChange={handleChange}
      maxLength={MAX}
      rows="5"
      cols="50"
      placeholder = "TYPE YOUR TEXT HERE..."></textarea>
      <p>{text.length} / {MAX} characters</p>
    </div>
  );
}

export default CharacterCounter

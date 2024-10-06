import React, {useState, useEffect} from 'react';
import './css/ChatLayout.css';

// const Header = ({ isVisible}) => {
//   if (!isVisible) return null;

//   return (
//     <div className="header" >
//       <h1>Stay informed, with the news that matters...</h1>
//     </div>
//   );
// };

const Header = ({ isVisible}) => {
  const [height, setHeight] = useState(isVisible ? '50px' : '0px');
  const [opacity, setOpacity] = useState(isVisible ? 1 : 0);

  useEffect(() => {
    console.log("In useEffect");
      if (isVisible) {
          setHeight('50px');
          setOpacity(1);
      } else {
          setOpacity(0);
          setTimeout(() => setHeight('0px'), 300);  // Delay shrinking height until opacity transition ends
      }
  }, [isVisible]);

  return (
      <div
          className="header"
          style={{
              height: height,
              opacity: opacity,
              overflow: 'hidden',
              transition: 'height 0.9s ease, opacity 0.3s ease',
          }}
      >
          <h1>Stay informed, with the news that matters...</h1>
      </div>
  );
};

export default Header;

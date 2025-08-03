import React from 'react';
import DateTimeSelector from '../date-time-selector/DateTimeSelector';
import AsyncInput from '../async-input/AsyncInput';

const Home: React.FC = () => {
  return (
    <div>
      <p><br/></p>
    

      <DateTimeSelector />
      From where do you want to start your trip?
      <AsyncInput />
      Where do you want to go?
      <AsyncInput />
    </div>
  );
};

export default Home;

import React from 'react';
import './style/Home.css'

export const Home: React.FC = () => {
  return (
    <div className="page">
      <div className="glass-card center">
        <h2>Багшийн туслах</h2>
        <p>Spring Boot микросервисүүд (Auth, Students, Files, Questions, Evaluation) -ийн хялбар фронтенд</p>
        <p>нэвтрэх/бүртгүүлэх хэсэгт Бүртгүүлж ашиглана уу.</p>
      </div>
    </div>
  );
};

export default Home;

import React, { useState, useEffect } from 'react';
import { reservationData } from '../data';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import TimePicker from 'react-time-picker';
import '../timepicker.css';
import {FaUsers, FaCalendar, FaClock} from 'react-icons/fa';
import {motion} from 'framer-motion';
import {staggerContainer,fadeIn } from '../variants';


const Reservation = () => {
  const{title, subtitle, modelImg, btnText}=reservationData;
  const[startDate, setStartDate] =useState(new Date());
  const [value, setValue]=useState('10:00');
  const [peopleCount, setPeopleCount] = useState('');
  
  const [disabledDates, setDisabledDates] = useState([]);  // yeni state
  const handleSubmit = async (e) => {
  e.preventDefault();

  const data = {
    date: startDate.toISOString(), // tarih string formatında gönder
    time: value,
    people_count: Number(peopleCount),
  };

  try {
    const res = await fetch("https://back-end-restaurant-1.onrender.com/api/reservations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const responseData = await res.json();
    console.log("Backend response:", responseData);

    if (res.ok) {
      alert("Rezervasyon başarıyla gönderildi!");
      setPeopleCount("");
    } else {
      alert("Bir hata oluştu: " + responseData.message);
    }
  } catch (err) {
    console.error("İstek hatası:", err);
    alert("Sunucuya bağlanırken hata oluştu.");
  }
};


 useEffect(() => {
    fetch('https://back-end-restaurant-1.onrender.com/api/fully-booked-dates')
      .then(res => res.json())
      .then(dates => {
        // Backendden gelen yyyy-MM-dd stringlerini Date objesine çevir
        const parsedDates = dates.map(dateStr => new Date(dateStr + 'T00:00:00'));
        setDisabledDates(parsedDates);
      })
      .catch(err => console.error('Disable dates fetch error:', err));
  }, []);
  
  return(

    <section id="book a table" className='relative top-96 z-30  pb-20 lg:py-[100px]'>
      <div  className=' container mx-auto'>
        {/*text */}
          <motion.div 
          variants={staggerContainer}
          initial='hidden'
          whileInView={ 'show'}
          className='text-center'>
          {/*title */}
          <motion.h2 variants={fadeIn('up', 'tween', 0.2, 1.6)} className='h2 capitalize '>{title}</motion.h2>
            {/*subtitle */}
          <motion.p variants={fadeIn('up', 'tween', 0.4, 1.6)} className='mb-8 text-dark'>{subtitle}</motion.p>
            {/*model */}
          <motion.div variants={fadeIn('up', 'tween', 0.6, 1.6)} className='flex justify-center mb-8'>
            <img src={modelImg} alt=""/>
          </motion.div>
          </motion.div>
           {/*form */}
          <motion.form 
           onSubmit={handleSubmit}
          variants={fadeIn('up', 'tween', 0.7, 1.6)}
          initial='hidden'
          whileInView={ 'show'}
          >
            <div className='flex  flex-col lg:flex-row gap-y-4 items-center justify-between mb-8'>
            {/*datepicker */}
              <div >
                <div className='flex items-center gap-x-[10px] font-semibold text-dark text-base mb-3'>
                  <FaCalendar/>

                  <div>Gün Seçin</div>
                </div>
                <DatePicker 
                 className='input'
                 selected={startDate}
                 excludeDates={disabledDates}  // bu satır eklendi
                 minDate={new Date()}           // geçmiş tarih seçimini engellemek için önerilir
                  onChange={(date) => setStartDate(date)}/>
              </div>
               {/*timepicker */}
               <div>
                 <div className='flex items-center gap-x-[10px] font-semibold text-dark text-base mb-3'>
                  <FaClock/>

                  <div>Saat Seçin</div>
                </div>
                <TimePicker 
                className='input'
                clearIcon={false}
                clockIcon={false}
                onChange={setValue}
                value={value}
                />
               </div>
                {/*person number */}
                <div> 
                   <div className='flex items-center gap-x-[10px] font-semibold text-dark text-base mb-3'>
                  <FaUsers/>

                  <div>Kaç kişi?</div>
                </div>
                <input className='input' type='text' placeholder='1' required value={peopleCount}
                  onChange={(e) => setPeopleCount(e.target.value)}/>
                </div>
            </div>
             {/*buton */}
             <div className='max-w-[316px] mx-auto flex justify-center'>
              <button className='btn capitalize w-full lg-w-auto'>{btnText}</button>
             </div>
          </motion.form>
      </div>
    </section>

  ) 
};

export default Reservation;

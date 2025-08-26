import "./App.css";
import { useState, useEffect } from "react";
import * as React from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Clock from "./clock";

function App() {
  const [name, setName] = useState(null);
  const [birthday, setBirthday] = useState(null);
  const [birthdayInfo, setBirthdayInfo] = useState(null);
  const [hideDisplay, setHideDisplay] = useState(true);
  const [hideClock, setHideClock] = useState(true);

  useEffect(() => {
    if (!birthday) return;

    const updateInfo = () => {
      setBirthdayInfo(calculateBirthdayInfo(birthday));
    };

    updateInfo();
    const timer = setInterval(updateInfo, 10);
    return () => clearInterval(timer); // eslint-disable-next-line
  }, [birthday]);
  function capName(val) {
    return String(val).charAt(0).toUpperCase() + String(val).slice(1);
  }

  function formart(x) {
    return x?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const firstName = formData.get("firstName").trim();
    const birthDate = formData.get("birthDate");

    setName(firstName);
    setBirthday(birthDate);
  };

  function calculateBirthdayInfo(birthday) {
    if (!birthday) return null;

    const birthDate = new Date(birthday);
    const today = new Date();

    // --- Age Calculations ---
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += prevMonth.getDate();
    }

    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const exactYears = years;
    const exactMonths = months;
    const exactDays = days;

    const diffMs = today - birthDate;
    const ms = diffMs;
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const daysTotal = Math.floor(hours / 24);
    const weeks = Math.floor(daysTotal / 7);
    const decades = Math.floor(years / 10);
    const monthsApprox = Math.floor(years * 12);

    // --- Next Birthday ---
    let nextBday = new Date(
      today.getFullYear(),
      birthDate.getMonth(),
      birthDate.getDate()
    );
    if (nextBday < today) {
      nextBday = new Date(
        today.getFullYear() + 1,
        birthDate.getMonth(),
        birthDate.getDate()
      );
    }
    const daysUntilNext = Math.ceil((nextBday - today) / (1000 * 60 * 60 * 24));

    // --- Weekday & Rarity ---
    const weekdays = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    const dayOfWeek = weekdays[birthDate.getDay()];
    const rarityMap = {
      Sunday: "most rare",
      Monday: "4th rarest",
      Tuesday: "least rarest",
      Wednesday: "3rd rarest",
      Thursday: "2nd rarest",
      Friday: "5th rarest",
      Saturday: "6th rarest",
    };
    const rarity = rarityMap[dayOfWeek] || "average";

    // --- Zodiac ---
    const month = birthDate.getMonth() + 1;
    const date = birthDate.getDate();
    const zodiac = getZodiacSign(month, date);

    // --- Lunar Zodiac ---
    const lunarAnimals = [
      "Rat",
      "Ox",
      "Tiger",
      "Rabbit",
      "Dragon",
      "Snake",
      "Horse",
      "Goat",
      "Monkey",
      "Rooster",
      "Dog",
      "Pig",
    ];
    const lunarZodiac = lunarAnimals[(birthDate.getFullYear() - 4) % 12];

    return {
      ms,
      seconds,
      minutes,
      hours,
      days: daysTotal,
      weeks,
      months: monthsApprox,
      years,
      decades,
      exactYears,
      exactMonths,
      exactDays,
      nextBday: { date: nextBday, daysUntil: daysUntilNext },
      dayOfWeek,
      rarity,
      zodiac,
      lunarZodiac,
    };
  }

  function getZodiacSign(month, day) {
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18))
      return "Aquarius";
    if ((month === 2 && day >= 19) || (month === 3 && day <= 20))
      return "Pisces";
    if ((month === 3 && day >= 21) || (month === 4 && day <= 19))
      return "Aries";
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20))
      return "Taurus";
    if ((month === 5 && day >= 21) || (month === 6 && day <= 20))
      return "Gemini";
    if ((month === 6 && day >= 21) || (month === 7 && day <= 22))
      return "Cancer";
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return "Leo";
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22))
      return "Virgo";
    if ((month === 9 && day >= 23) || (month === 10 && day <= 22))
      return "Libra";
    if ((month === 10 && day >= 23) || (month === 11 && day <= 21))
      return "Scorpio";
    if ((month === 11 && day >= 22) || (month === 12 && day <= 21))
      return "Sagittarius";
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19))
      return "Capricorn";
    return "";
  }

  return (
    <React.Fragment>
      <Container maxWidth="lg">
        {hideClock && (
          <Clock setHideDisplay={setHideDisplay} hideDisplay={hideDisplay} />
        )}
        {!name && !birthday ? (
          <Box sx={{ height: "98vh" }}>
            <div className="card">
              <h1>Welcome</h1>
              <form className="form" onSubmit={handleSubmit}>
                <label>First Name</label>
                <div className="textbox">
                  <input required type="text" name="firstName" />
                </div>
                <label>Birth Day</label>
                <div className="textbox">
                  <input
                    required
                    type="date"
                    name="birthDate"
                    min={"1900-01-01"}
                    max={new Date().toISOString().split("T")[0]}
                  />
                </div>
                <button type="submit">My Time</button>
              </form>
            </div>
          </Box>
        ) : (
          <Box sx={{ height: "98vh" }}>
            {hideDisplay && (
              <div className="container">
                <div
                  className="body-card w-100 pointer"
                  onClick={() => setHideClock(!hideClock)}
                >
                  Hello, {capName(name)}
                </div>
                <div className="body-card h-fit">
                  <div className="underline">decades</div>
                  <p>{birthdayInfo?.decades}</p>
                </div>
                <div className="body-card h-fit">
                  <div className="underline">years</div>
                  <p>{birthdayInfo?.years}</p>
                </div>
                <div className="body-card h-fit">
                  <div className="underline">months</div>
                  <p>{formart(birthdayInfo?.months)}</p>
                </div>
                <div className="body-card h-fit">
                  <div className="underline">weeks</div>
                  <p>{formart(birthdayInfo?.weeks)}</p>
                </div>
                <div className="body-card h-fit">
                  <div className="underline">days</div>
                  <p>{formart(birthdayInfo?.days)}</p>
                </div>
                <div className="body-card h-fit">
                  <div className="underline">hours</div>
                  <p>{formart(birthdayInfo?.hours)}</p>
                </div>
                <div className="body-card h-fit">
                  <div className="underline">minutes</div>
                  <p>{formart(birthdayInfo?.minutes)}</p>
                </div>
                <div className="body-card h-fit">
                  <div className="underline">seconds</div>
                  <p>{formart(birthdayInfo?.seconds)}</p>
                </div>
                <div className="body-card h-fit">
                  <div className="underline">milliseconds</div>
                  <p>{formart(birthdayInfo?.ms)}</p>
                </div>
                <div className="body-card w-100">
                  <div>
                    {birthdayInfo?.exactYears} years,{" "}
                    {birthdayInfo?.exactMonths} months,{" "}
                    {birthdayInfo?.exactDays} days old
                  </div>
                  <div>
                    {birthdayInfo?.nextBday.daysUntil} days until your next
                    birth day
                  </div>
                </div>
                <div className="body-card h-15">
                  <p>
                    You were born on a {birthdayInfo?.dayOfWeek}, the{" "}
                    {birthdayInfo?.rarity} day of the week to be born
                  </p>
                </div>
                <div className="body-card h-15">
                  <p>your zodiac sign is a {birthdayInfo?.zodiac}</p>
                </div>
                <div className="body-card h-15">
                  <p>
                    you were born in the year of the {birthdayInfo?.lunarZodiac}
                  </p>
                </div>
                <div className="body-card h-15">famous person</div>
                <div className="body-card h-15">most popular song</div>
                <div className="body-card h-15">most popular movie</div>
              </div>
            )}
          </Box>
        )}
      </Container>
    </React.Fragment>
  );
}

export default App;

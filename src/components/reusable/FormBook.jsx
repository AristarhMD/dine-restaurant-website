import { useState } from "react";
import { useNavigate } from "react-router";

const EMAIL_CHECK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATA_INPUTS = ["month", "day", "year"];
const TIME_INPUTS = ["hour", "minute"];

// Checking if the field is empty
const isEmpty = (value) => String(value).trim() === "";

// Validation of the form input.
function validate(booking) {
  const errors = {};

  if (isEmpty(booking.name)) {
    errors.name = "This field is required";
  }

  if (isEmpty(booking.email)) {
    errors.email = "This field is required";
  } else if (!EMAIL_CHECK.test(booking.email.trim())) {
    errors.email = "Please use a valid email address";
  }

  if (DATA_INPUTS.some((field) => isEmpty(booking[field]))) {
    errors.date = "This field is incomplete";
  }

  if (TIME_INPUTS.some((field) => isEmpty(booking[field]))) {
    errors.time = "This field is incomplete";
  }

  return errors;
}

function FieldError({ id, message }) {
  return (
    <span
      id={id}
      className={`invisible preset-8 text-red-500 ${message ? "visible" : "invisible"}`}
    >
      {message || "\u00A0"}
    </span>
  );
}

export default function FormBook() {
  const navigate = useNavigate();

  const [booking, setBooking] = useState({
    name: "",
    email: "",
    month: "",
    day: "",
    year: "",
    hour: "",
    minute: "",
    partOfDay: "AM",
    person: 1,
  });

  const [submitted, setSubmitted] = useState(false);

  const errors = submitted ? validate(booking) : {};

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBooking((prev) => ({ ...prev, [name]: value }));
  };

  const handlePersonChange = (operation) => {
    setBooking((prev) => ({
      ...prev,
      person: Math.max(1, (Number(prev.person) || 1) + operation),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    const found = validate(booking);

    const firstInvalid = found.name
      ? "name"
      : found.email
        ? "email"
        : found.date
          ? DATA_INPUTS.find((data) => isEmpty(booking[data]))
          : found.time
            ? TIME_INPUTS.find((time) => isEmpty(booking[time]))
            : null;

    if (firstInvalid) {
      e.currentTarget.elements[firstInvalid].focus();
      return;
    }

    navigate("/");
    setBooking({
      name: "",
      email: "",
      month: "",
      day: "",
      year: "",
      hour: "",
      minute: "",
      partOfDay: "AM",
      person: 1,
    });
  };

  return (
    <form
      noValidate
      action="#"
      className="bg-neutral-0 absolute z-5 left-1/2 xl:left-[51%] -translate-x-1/2 xl:translate-x-0 -top-34.25 md:-top-57.5 xl:-top-61.75 py-9 px-8 md:p-12 shadow-presentation w-[88%] md:w-[70.31%] max-w-135 flex flex-col gap-3 "
      onSubmit={handleSubmit}
    >
      <div className="flex flex-col gap-3">
        <input
          type="text"
          name="name"
          id="name"
          placeholder="Name"
          value={booking.name}
          onChange={handleChange}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          className="basic-input w-full"
        />
        <FieldError id="name-error" message={errors.name} />
      </div>

      <div className="flex flex-col gap-3">
        <input
          type="email"
          name="email"
          id="email"
          placeholder="Email"
          value={booking.email}
          onChange={handleChange}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className="basic-input"
        />
        <FieldError id="email-error" message={errors.email} />
      </div>

      <div className="flex flex-col mb-5 md:flex-row gap-2 w-full md:justify-between">
        <label
          htmlFor="month"
          aria-invalid={!!errors.date}
          className="basic-label"
        >
          Pick a date
          <FieldError id="date-error" message={errors.date} />
        </label>
        <div className="flex items-center justify-between w-full gap-1">
          <input
            type="number"
            name="month"
            id="month"
            placeholder="MM"
            value={booking.month}
            onChange={handleChange}
            aria-invalid={!!errors.date && isEmpty(booking.month)}
            aria-describedby={errors.date ? "date-error" : undefined}
            className="basic-input w-[30%] md:basis-20"
            min={1}
            max={12}
          />
          <input
            type="number"
            name="day"
            id="day"
            placeholder="DD"
            value={booking.day}
            onChange={handleChange}
            aria-invalid={!!errors.date && isEmpty(booking.day)}
            aria-describedby={errors.date ? "date-error" : undefined}
            className="basic-input w-[30%] md:basis-20"
            min={1}
            max={31}
          />
          <input
            type="number"
            name="year"
            id="year"
            placeholder="YYYY"
            value={booking.year}
            onChange={handleChange}
            aria-invalid={!!errors.date && isEmpty(booking.year)}
            aria-describedby={errors.date ? "date-error" : undefined}
            className="basic-input w-[40%] md:basis-24"
            min={2026}
          />
        </div>
      </div>

      <div className="time-div flex flex-col mb-5 md:flex-row gap-2 w-full md:justify-between">
        <label
          htmlFor="hour"
          aria-invalid={!!errors.time}
          className="basic-label"
        >
          Pick a time
          <FieldError id="time-error" message={errors.time} />
        </label>
        <div className="flex items-end justify-center w-full gap-3">
          <input
            type="number"
            name="hour"
            id="hour"
            placeholder="09"
            value={booking.hour}
            onChange={handleChange}
            aria-invalid={!!errors.time && isEmpty(booking.hour)}
            aria-describedby={errors.time ? "time-error" : undefined}
            className="basic-input w-[30%] md:basis-20"
            min={1}
            max={12}
          />
          <input
            type="number"
            name="minute"
            id="minute"
            placeholder="00"
            value={booking.minute}
            onChange={handleChange}
            aria-invalid={!!errors.time && isEmpty(booking.minute)}
            aria-describedby={errors.time ? "time-error" : undefined}
            className="basic-input w-[30%] md:basis-20"
            min={0}
            max={59}
          />
          <select
            name="partOfDay"
            id="partOfDay"
            value={booking.partOfDay}
            onChange={handleChange}
            aria-invalid={!!errors.time}
            aria-describedby={errors.time ? "time-error" : undefined}
            className="basic-input w-[40%] md:basis-24 
            "
          >
            <option value="AM">AM</option>
            <option value="PM">PM</option>
          </select>
        </div>
      </div>
      <div>
        <div className="w-full grid grid-cols-[min-content_1fr_min-content] gap-x-4 pb-3 border-b border-neutral-400 md:px-5">
          <button
            type="button"
            aria-label="Decreasing number of people"
            onClick={() => handlePersonChange(-1)}
            className="cursor-pointer size-7.5 flex items-center justify-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="7" height="3">
              <path fill="#9E7F66" d="M6.425 2.977V.601H.629v2.376z" />
            </svg>
          </button>
          <input
            type="number"
            name="person"
            id="person"
            placeholder="1"
            value={booking.person}
            onChange={handleChange}
            className="text-center w-full"
            readOnly
            aria-label="Number of the persons for the table"
          />
          <button
            type="button"
            aria-label="Increasing number of people"
            onClick={() => handlePersonChange(1)}
            className="cursor-pointer size-7.5 flex items-center justify-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="10" height="11">
              <path
                fill="#9E7F66"
                d="M6.227 10.156V6.727h3.429V4.342H6.227V.913H3.842v3.429H.413v2.385h3.429v3.429z"
              />
            </svg>
          </button>
        </div>
        <span className="invisible preset-8 text-red-500">
          This field is incomplete
        </span>
      </div>
      <button className="btn-book btnTThree">make reservation</button>
    </form>
  );
}

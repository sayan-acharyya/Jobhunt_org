import React, { useEffect, useState } from "react";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";

const filterData = [
  {
    filterType: "Location",
    array: [
      "Delhi NCR",
      "Bangalore",
      "Hyderabad",
      "Pune",
      "Mumbai",
      "Chennai",
      "Kolkata",
    ],
  },
  {
    filterType: "Industry",
    array: [
      "Frontend Developer",
      "Backend Developer",
      "Full Stack Developer",
      "Data Scientist",
      "UI/UX Designer",
      "DevOps Engineer",
      "Cloud Engineer",
    ],
  },
  {
    filterType: "Salary",
    array: [
      "0-40k",
      "42-1lakh",
      "1lakh to 5lakh",
      "7lakh to 10lakh",
      "12lakh to 15lakh",
    ],
  },
];

const FilterCard = () => {
  const [selectedValue, setSelectedValue] = useState("");
  const dispatch = useDispatch();

  const changeHandle = (value) => {
    setSelectedValue(value);
  }

  useEffect(() => {

    dispatch(setSearchedQuery(selectedValue));

  }, [selectedValue]);

  return (
    <div className="w-full bg-white rounded-2xl p-6 shadow-md border border-gray-100 overflow-hidden">
      {/* Header */}
      <h1 className="text-2xl font-bold text-purple-700 mb-4">Filter Jobs</h1>
      <hr className="mb-4 border-gray-200" />

      {/* Filter Options */}
      <RadioGroup
        value={selectedValue}
        onValueChange={changeHandle}
        className="space-y-6"
      >
        {filterData.map((data, index) => (
          <div key={index} className="space-y-2">
            <h2 className="font-bold text-lg text-gray-800 border-l-4 border-purple-500 pl-2">
              {data.filterType}
            </h2>

            <div className="pl-4 mt-2 space-y-1">
              {data.array.map((item, idx) => {
                const itemId = `id${index}-${idx}`;
                return (
                  <div
                    key={itemId}
                    className="flex items-center gap-2 hover:bg-purple-50 rounded-md p-1 transition-all"
                  >
                    <RadioGroupItem value={item} id={itemId} />
                    <Label
                      htmlFor={itemId}
                      className="text-sm text-gray-700 cursor-pointer"
                    >
                      {item}
                    </Label>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
};

export default FilterCard;

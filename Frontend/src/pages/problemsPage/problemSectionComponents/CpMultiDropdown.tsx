import { useEffect, useRef, useState } from "react";
import { LuChevronDown, LuCheck } from "react-icons/lu";

interface Option {
  name: string;
  value: string;
}

interface Props {
  title: string;
  options: Option[];
  selected: string[];
  onSelect: (values: string[]) => void;
}

const CpMultiDropdown = ({ title, options, selected, onSelect }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleOption = (value: string) => {
    if(value=="any")setIsOpen(false);
    const updated = selected.includes(value)
      ? selected.filter((item) => item !== value)
      : [...selected, value];
    onSelect(updated);
  };


  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={dropdownRef} className="relative w-full lg:w-40 shrink-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-sm flex items-center justify-between gap-2 border border-gray-300 rounded-lg px-3 py-2 cursor-pointer"
      >
        <span className="truncate">
          {selected.length > 0 ? `${selected.length} selected` : title}
        </span>

        <LuChevronDown
          className={`shrink-0 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-48 max-h-60 overflow-y-auto bg-white border border-gray-200 shadow-lg z-50 p-2 text-sm rounded-lg">
          {options.map((item) => (
            <button
              key={item.value}
              onClick={() => toggleOption(item.value)}
              className="flex items-center justify-between w-full text-left px-3 py-2 hover:bg-gray-100 rounded-sm cursor-pointer"
            >
              {item.name}

              {selected.includes(item.value) && (
                <LuCheck className="text-green-600" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CpMultiDropdown;

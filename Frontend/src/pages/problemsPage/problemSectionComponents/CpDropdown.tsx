import { useEffect, useRef, useState } from "react";
import { LuChevronDown } from "react-icons/lu";

interface CustomDropdownProps {
  title: string;
  value: string;
  options: {
    name: string;
    value: string;
  }[];
  onSelect: (value: string) => void;
}

const CpDropdown = ({
  title,
  value,
  options,
  onSelect,
}: CustomDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // the first option is the default, so show the title for it
  const label =
    value === options[0]?.value
      ? title
      : (options.find((item) => item.value === value)?.name ?? title);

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
    <div ref={dropdownRef} className="relative w-full lg:w-35">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full min-w-0 text-sm flex items-center justify-between gap-2 border border-gray-300 rounded-lg px-3 py-2 cursor-pointer"
      >
        <span className="truncate">{label}</span>
        <LuChevronDown
          className={`shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="max-h-60 overflow-y-auto absolute top-full left-0 mt-2 w-full bg-white border border-gray-200 shadow-lg z-50 px-2 py-2 text-sm rounded-sm">
          {options.map((item) => (
            <button
              key={item.value}
              onClick={() => {
                onSelect(item.value);
                setIsOpen(false);
              }}
              className="block w-full text-left px-3 py-2 hover:bg-gray-100 rounded-sm cursor-pointer"
            >
              {item.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CpDropdown;
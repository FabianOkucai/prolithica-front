"use client"
import React, { useState, useRef, useEffect } from 'react'
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'

interface SearchProps {
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  onSubmit?: (value: string) => void
  className?: string
  size?: 'sm' | 'md' | 'lg'
  showClearButton?: boolean
  autoFocus?: boolean
}

export const Search: React.FC<SearchProps> = ({
  placeholder = "Search...",
  value = "",
  onChange,
  onSubmit,
  className = "",
  size = "md",
  showClearButton = true,
  autoFocus = false
}) => {
  const [internalValue, setInternalValue] = useState(value)
  const [isFocused, setIsFocused] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setInternalValue(value)
  }, [value])

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus()
    }
  }, [autoFocus])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value
    setInternalValue(newValue)
    onChange?.(newValue)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit?.(internalValue)
  }

  const handleClear = () => {
    setInternalValue("")
    onChange?.("")
    inputRef.current?.focus()
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      inputRef.current?.blur()
    }
  }

  const sizeClasses = {
    sm: "px-3 py-2 text-sm",
    md: "px-4 py-3 text-sm", 
    lg: "px-5 py-4 text-base"
  }

  const iconSizes = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6"
  }

  return (
    <form onSubmit={handleSubmit} className={cn("relative", className)}>
      <div className="relative">
        {/* Search Icon */}
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <MagnifyingGlassIcon 
            className={cn(
              iconSizes[size],
              isFocused ? "text-green-500" : "text-gray-400",
              "transition-colors duration-200"
            )} 
          />
        </div>

        {/* Input Field */}
        <input
          ref={inputRef}
          type="text"
          value={internalValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className={cn(
            "w-full rounded-2xl border border-green-200 bg-white placeholder-gray-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent",
            sizeClasses[size],
            "pl-10", // Space for search icon
            showClearButton && internalValue && "pr-10", // Space for clear button
            isFocused && "shadow-lg",
            className
          )}
        />

        {/* Clear Button */}
        {showClearButton && internalValue && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 transition-colors duration-200"
            aria-label="Clear search"
          >
            <XMarkIcon className={iconSizes[size]} />
          </button>
        )}
      </div>

      {/* Focus Ring Effect */}
      {isFocused && (
        <div className="absolute inset-0 rounded-2xl ring-2 ring-green-500 ring-opacity-20 pointer-events-none animate-scale-in" />
      )}
    </form>
  )
}

// Search with suggestions dropdown
interface SearchWithSuggestionsProps extends SearchProps {
  suggestions?: string[]
  onSuggestionClick?: (suggestion: string) => void
  showSuggestions?: boolean
}

export const SearchWithSuggestions: React.FC<SearchWithSuggestionsProps> = ({
  suggestions = [],
  onSuggestionClick,
  showSuggestions = true,
  ...searchProps
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [filteredSuggestions, setFilteredSuggestions] = useState<string[]>([])

  useEffect(() => {
    if (searchProps.value && showSuggestions) {
      const filtered = suggestions.filter(suggestion =>
        suggestion.toLowerCase().includes(searchProps.value!.toLowerCase())
      )
      setFilteredSuggestions(filtered)
      setIsOpen(filtered.length > 0)
    } else {
      setIsOpen(false)
    }
  }, [searchProps.value, suggestions, showSuggestions])

  const handleSuggestionClick = (suggestion: string) => {
    onSuggestionClick?.(suggestion)
    setIsOpen(false)
  }

  return (
    <div className="relative">
      <Search
        {...searchProps}
        onFocus={() => setIsOpen(filteredSuggestions.length > 0)}
        onBlur={() => setTimeout(() => setIsOpen(false), 200)} // Delay to allow click
      />
      
      {isOpen && filteredSuggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-green-200 rounded-2xl shadow-xl z-50 max-h-60 overflow-y-auto animate-slide-up">
          {filteredSuggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className="w-full px-4 py-3 text-left hover:bg-green-50 transition-colors duration-200 first:rounded-t-2xl last:rounded-b-2xl"
            >
              <div className="flex items-center space-x-3">
                <MagnifyingGlassIcon className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-900">{suggestion}</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

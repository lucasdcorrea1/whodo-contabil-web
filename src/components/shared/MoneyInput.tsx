import * as React from "react"
import { Input, InputProps } from "@/components/ui/input"
import { formatMoney, parseMoney } from "@/lib/utils"

interface MoneyInputProps extends Omit<InputProps, 'value' | 'onChange'> {
  value: number
  onChange: (value: number) => void
}

export function MoneyInput({ value, onChange, ...props }: MoneyInputProps) {
  const [displayValue, setDisplayValue] = React.useState(() => 
    value ? formatMoney(value) : ''
  )
  
  React.useEffect(() => {
    if (value) {
      setDisplayValue(formatMoney(value))
    } else {
      setDisplayValue('')
    }
  }, [value])
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value
    
    // Remove all non-digit characters except comma
    const cleaned = rawValue.replace(/[^\d,]/g, '')
    
    if (cleaned === '') {
      setDisplayValue('')
      onChange(0)
      return
    }
    
    // Parse and format
    const numericValue = parseMoney(cleaned)
    onChange(numericValue)
    setDisplayValue(cleaned)
  }
  
  const handleBlur = () => {
    if (value) {
      setDisplayValue(formatMoney(value))
    }
  }
  
  const handleFocus = () => {
    if (value) {
      // Show raw number with comma for decimal
      setDisplayValue(value.toFixed(2).replace('.', ','))
    }
  }
  
  return (
    <Input
      type="text"
      inputMode="decimal"
      value={displayValue}
      onChange={handleChange}
      onBlur={handleBlur}
      onFocus={handleFocus}
      placeholder="R$ 0,00"
      {...props}
    />
  )
}

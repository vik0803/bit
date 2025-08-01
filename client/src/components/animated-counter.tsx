import { useCountUp } from '@/hooks/useCountUp';

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
  decimals?: number;
}

export default function AnimatedCounter({ 
  end, 
  suffix = '', 
  prefix = '', 
  duration = 2000,
  className = '',
  decimals = 0
}: AnimatedCounterProps) {
  const { count, ref } = useCountUp({ end, duration });

  const formatNumber = (num: number) => {
    // For decimal numbers, use the specified decimal places
    if (decimals > 0) {
      return num.toFixed(decimals);
    }
    
    // For whole numbers, apply K/M formatting
    const roundedNum = Math.floor(num);
    if (roundedNum >= 1000000) {
      return (roundedNum / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    }
    if (roundedNum >= 1000) {
      return (roundedNum / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    }
    return roundedNum.toString();
  };

  return (
    <div ref={ref} className={className}>
      {prefix}{formatNumber(count)}{suffix}
    </div>
  );
}
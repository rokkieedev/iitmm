import { useCallback } from 'react';
import { toast } from 'sonner';

interface RazorpayOptions {
    amount: number;
    name: string;
    description: string;
    order_id?: string;
    handler: (response: any) => void;
    prefill?: {
        name?: string;
        email?: string;
        contact?: string;
    };
    notes?: Record<string, string>;
    theme?: {
        color?: string;
    };
}

declare global {
    interface Window {
        Razorpay: any;
    }
}

export const useRazorpay = () => {
    const openRazorpay = useCallback((options: Omit<RazorpayOptions, 'key'>) => {
        // Razorpay requires amount in paise (1 INR = 100 paise)
        const razorpayOptions = {
            key: 'rzp_test_placeholder', // Replace with actual key in production
            currency: 'INR',
            ...options,
            amount: options.amount * 100,
            image: 'https://upload.wikimedia.org/wikipedia/en/thumb/6/69/IIT_Madras_Logo.svg/200px-IIT_Madras_Logo.svg.png',
            modal: {
                ondismiss: () => {
                    toast.info('Payment cancelled');
                },
            },
        };

        if (!window.Razorpay) {
            toast.error('Razorpay SDK not loaded. Please check your internet connection.');
            return;
        }

        const rzp = new window.Razorpay(razorpayOptions);
        rzp.open();
    }, []);

    return { openRazorpay };
};

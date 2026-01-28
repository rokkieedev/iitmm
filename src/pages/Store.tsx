import { ShoppingCart, CreditCard, ShieldCheck, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useRazorpay } from '@/hooks/useRazorpay';
import { toast } from 'sonner';

export default function Store() {
    const { openRazorpay } = useRazorpay();
    const products = [
        {
            id: 'iit-m-mock-tests',
            title: 'IIT Madras Premium Mock Series',
            description: 'The definitive mock test series designed by top IIT Madras alumni. Includes 25 full-length tests with video solutions.',
            price: 1999,
            features: ['25 Full Length Tests', 'Video Solutions', 'Performance AI Analytics', 'All India Ranking'],
            bestSeller: true,
        },
        {
            id: 'iit-m-revision-guide',
            title: 'Quick Revision Guide 2026',
            description: 'Last-minute revision formulas and concept maps for Physics, Chemistry, and Mathematics.',
            price: 499,
            features: ['500+ Formula Sheets', 'Concept Maps', 'Previous Year Questions', 'PDF Downloadable'],
            bestSeller: false,
        }
    ];

    const handlePurchase = (product: any) => {
        openRazorpay({
            amount: product.price,
            name: 'IIT Madras Exam Hub',
            description: product.title,
            handler: (response: any) => {
                console.log('Payment Successful:', response);
                toast.success(`Payment Successful! Transaction ID: ${response.razorpay_payment_id}`);
            },
            prefill: {
                name: 'Student Name',
                email: 'student@example.com',
            },
            theme: {
                color: '#004225', // IIT Madras Dark Green
            },
        });
    };

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="text-center mb-16">
                <Badge variant="outline" className="mb-4 border-primary text-primary px-4 py-1">
                    OFFICIAL STORE
                </Badge>
                <h1 className="text-5xl font-bold mb-6 gradient-hero bg-clip-text text-transparent">
                    IIT Madras Premium Resources
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    Invest in your future with the most comprehensive study materials and test series curated by IIT Madras experts.
                </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2 max-w-5xl mx-auto">
                {products.map((product) => (
                    <Card key={product.id} className={`relative overflow-hidden border-2 transition-smooth hover:shadow-elegant ${product.bestSeller ? 'border-primary' : 'border-border'}`}>
                        {product.bestSeller && (
                            <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-4 py-1 text-sm font-bold rounded-bl-lg">
                                BEST SELLER
                            </div>
                        )}
                        <CardHeader>
                            <CardTitle className="text-2xl">{product.title}</CardTitle>
                            <CardDescription className="text-base min-h-[60px]">{product.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="mb-6">
                                <span className="text-4xl font-bold">₹{product.price}</span>
                                <span className="text-muted-foreground ml-2 line-through text-lg">₹{product.price * 2}</span>
                                <Badge variant="secondary" className="ml-3 bg-success/10 text-success border-success/20">
                                    50% OFF
                                </Badge>
                            </div>
                            <ul className="space-y-3 mb-6">
                                {product.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center gap-2">
                                        <ShieldCheck className="h-5 w-5 text-primary" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button
                                onClick={() => handlePurchase(product)}
                                className="w-full h-12 text-lg font-bold gap-2 shadow-glow hover:scale-[1.02] transition-transform"
                            >
                                <CreditCard className="h-5 w-5" />
                                Buy Now
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>

            <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center border-t pt-12">
                <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary">
                        <ShieldCheck className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">Secure Payments</h3>
                    <p className="text-muted-foreground text-sm">256-bit SSL encrypted payment gateway supported by Razorpay & Stripe.</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary">
                        <Zap className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">Instant Access</h3>
                    <p className="text-muted-foreground text-sm">Get immediate access to your digital resources right after payment.</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary">
                        <ShoppingCart className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">Verified Products</h3>
                    <p className="text-muted-foreground text-sm">Every resource is verified by IIT faculty for accuracy and quality.</p>
                </div>
            </div>
        </div>
    );
}

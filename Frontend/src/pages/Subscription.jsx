import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, X, CreditCard, Loader2, Crown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import { subscription } from '../services/api';

const Subscription = () => {
    const navigate = useNavigate();
    const [processingPayment, setProcessingPayment] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [currentPlan, setCurrentPlan] = useState('none');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCurrentPlan();
    }, []);

    const fetchCurrentPlan = async () => {
        try {
            const response = await subscription.getStatus();
            setCurrentPlan(response.data.data?.plan_type || 'none');
        } catch (err) {
            console.log('Not logged in or error fetching plan');
        } finally {
            setLoading(false);
        }
    };

    const plans = [
        {
            id: 'free',
            name: 'Free Plan',
            price: '$0',
            period: '/month',
            limit: '100 Images/day',
            features: [
                '100 Conversions Daily',
                'API Key Access',
                'Standard Support',
                'No Ads'
            ],
            available: true
        },
        {
            id: 'pro',
            name: 'Pro Plan',
            price: '$19',
            period: '/month',
            limit: '500 Images/day',
            features: [
                '500 Conversions Daily',
                'Priority Processing',
                'Private Customer Service',
                'Analytics Dashboard'
            ],
            available: false
        },
        {
            id: 'engineer',
            name: 'Engineer Plan',
            price: 'Custom',
            period: '',
            limit: '100k Images/day',
            features: [
                '100,000+ Conversions',
                'Dedicated Infrastructure',
                'SLA Guarantee',
                '24/7 Phone Support'
            ],
            available: false
        }
    ];

    const getButtonText = (plan) => {
        if (currentPlan === plan.id) return 'Current Plan';
        if (!plan.available) {
            if (plan.id === 'pro') return 'Coming Soon';
            if (plan.id === 'engineer') return 'Contact Sales';
        }
        return 'Subscribe Now';
    };

    const isButtonDisabled = (plan) => {
        return currentPlan === plan.id || !plan.available;
    };

    const handleSubscribe = async (planId) => {
        if (planId !== 'free' || currentPlan === planId) return;

        const user = localStorage.getItem('user');
        if (!user) {
            navigate('/login');
            return;
        }

        setSelectedPlan(planId);
    };

    const processPayment = async () => {
        setProcessingPayment(true);

        setTimeout(async () => {
            try {
                await subscription.upgrade('free');
                setProcessingPayment(false);
                setSelectedPlan(null);
                navigate('/dashboard');
            } catch (error) {
                console.error(error);
                setProcessingPayment(false);
            }
        }, 2000);
    };

    if (loading) {
        return (
            <div className="min-h-screen pt-24 flex items-center justify-center">
                <Loader2 className="animate-spin text-blue-400" size={32} />
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 px-4 pb-12">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-6">
                    Choose Your Plan
                </h1>
                <p className="text-xl text-slate-400">
                    Unlock higher limits and exclusive features.
                </p>
                {currentPlan !== 'none' && (
                    <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full text-green-400 text-sm">
                        <Crown size={16} /> You're on the <span className="font-bold uppercase">{currentPlan}</span> plan
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {plans.map((plan) => (
                    <GlassCard
                        key={plan.id}
                        className={`p-8 relative ${currentPlan === plan.id ? 'border-green-500/50 ring-2 ring-green-500/20' : plan.available ? 'border-blue-500/30' : 'opacity-75'}`}
                        hoverEffect={plan.available && currentPlan !== plan.id}
                    >
                        {currentPlan === plan.id && (
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-full">
                                ACTIVE
                            </div>
                        )}

                        <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                        <div className="flex items-end gap-1 mb-6">
                            <span className="text-4xl font-bold text-blue-400">{plan.price}</span>
                            <span className="text-slate-500 mb-1">{plan.period}</span>
                        </div>

                        <div className="space-y-4 mb-8">
                            <div className="flex items-center gap-3">
                                <div className="p-1 rounded-full bg-blue-500/20 text-blue-400">
                                    <Check size={14} />
                                </div>
                                <span className="text-slate-300 font-medium">{plan.limit}</span>
                            </div>
                            {plan.features.map((feature, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="p-1 rounded-full bg-slate-800 text-slate-500">
                                        <Check size={14} />
                                    </div>
                                    <span className="text-slate-400 text-sm">{feature}</span>
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={() => handleSubscribe(plan.id)}
                            disabled={isButtonDisabled(plan)}
                            className={`w-full py-3 rounded-xl font-bold flex items-center justify-center transition-all ${currentPlan === plan.id
                                    ? 'bg-green-500/20 text-green-400 border border-green-500/30 cursor-default'
                                    : plan.available
                                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:shadow-blue-500/25'
                                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                                }`}
                        >
                            {getButtonText(plan)}
                        </button>
                    </GlassCard>
                ))}
            </div>

            {/* Fake Payment Modal */}
            <AnimatePresence>
                {selectedPlan && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="bg-slate-900 border border-white/10 rounded-2xl p-8 max-w-md w-full shadow-2xl"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                    <CreditCard className="text-blue-400" /> Secure Payment
                                </h3>
                                <button
                                    onClick={() => !processingPayment && setSelectedPlan(null)}
                                    className="text-slate-500 hover:text-white"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="space-y-4 mb-8">
                                <div className="p-4 bg-slate-800/50 rounded-xl border border-white/5">
                                    <div className="flex justify-between mb-2">
                                        <span className="text-slate-400">Total Due</span>
                                        <span className="text-white font-bold">$0.00</span>
                                    </div>
                                    <p className="text-xs text-slate-500">Free Plan Subscription</p>
                                </div>
                            </div>

                            <button
                                onClick={processPayment}
                                disabled={processingPayment}
                                className="w-full py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                            >
                                {processingPayment ? (
                                    <>
                                        <Loader2 className="animate-spin" /> Processing...
                                    </>
                                ) : (
                                    'Confirm Payment ($0)'
                                )}
                            </button>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Subscription;

import { useEffect, useRef, useState } from 'react';

const Checkout = ({
  amount: initialAmount = '',
  currency = 'KES',
  className = '',
  label = 'Support',
  isLive = true,
  allowCustomAmount = false,
}) => {
  const [amount, setAmount] = useState(initialAmount);
  const intasendInstance = useRef(null);
  const PUBLIC_KEY = isLive
    ? 'ISPubKey_live_613195b6-50cf-4be2-aca7-797d69e0e635'
    : 'ISPubKey_test_26815bc7-94a7-40b1-8044-a292ba6cd3f5';

  useEffect(() => {
    const initIntaSend = () => {
      if (window.IntaSend && !intasendInstance.current) {
        try {
          const instance = new window.IntaSend({
            publicAPIKey: PUBLIC_KEY,
            live: isLive,
          });

          instance.on('COMPLETE', (response) => {
            console.log('IntaSend COMPLETE:', response);
            alert('Thank you for the support.');
          });
          instance.on('FAILED', (response) => {
            console.warn('IntaSend FAILED:', response);
            alert('Support did not go through. Please try again.');
          });
          instance.on('IN-PROGRESS', () => {
            console.log('IntaSend IN-PROGRESS...');
          });

          intasendInstance.current = instance;
        } catch (err) {
          console.error('Failed to initialize IntaSend:', err);
        }
      }
    };

    if (window.IntaSend) {
      initIntaSend();
    } else {
      const interval = setInterval(() => {
        if (window.IntaSend) {
          initIntaSend();
          clearInterval(interval);
        }
      }, 500);
      return () => clearInterval(interval);
    }
  }, [isLive, PUBLIC_KEY]);

  const handlePayment = (event) => {
    event.preventDefault();

    if (amount <= 0) {
      alert('Enter a valid support amount.');
      return;
    }

    const paymentData = {
      amount,
      currency,
      email: 'donor@example.com',
      first_name: 'Donor',
      last_name: 'User',
      country: 'KE',
    };

    if (intasendInstance.current) {
      intasendInstance.current.run(paymentData);
    } else if (window.IntaSend) {
      try {
        const instance = new window.IntaSend({
          publicAPIKey: PUBLIC_KEY,
          live: isLive,
        });
        instance.run(paymentData);
      } catch (err) {
        console.error('Direct run failed:', err);
        alert('Opening the payment sheet... please try again.');
      }
    }
  };

  const defaultClasses = 'btn btn-primary';

  if (allowCustomAmount) {
    return (
      <div className={`donate-control ${className}`}>
        <label className="donate-amount">
          <span className="donate-currency">{currency}</span>
          <input
            type="number"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            className="donate-input"
            placeholder="500"
            aria-label={`Support amount in ${currency}`}
          />
        </label>
        <button type="button" onClick={handlePayment} className="btn btn-sage">
          {label}
        </button>
      </div>
    );
  }

  return (
    <button type="button" onClick={handlePayment} className={className || defaultClasses}>
      {label}
    </button>
  );
};

export default Checkout;

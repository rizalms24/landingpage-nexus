/**
 * Pricing Billing Toggle Functionality
 * Handles Monthly vs Annual billing switch with animated price update
 */

document.addEventListener('DOMContentLoaded', () => {
  const billingToggle = document.getElementById('billing-toggle');
  const labelMonthly = document.getElementById('label-monthly');
  const labelAnnually = document.getElementById('label-annually');
  const priceStarter = document.getElementById('price-starter');
  const pricePro = document.getElementById('price-pro');
  const priceEnterprise = document.getElementById('price-enterprise');
  const periodLabels = document.querySelectorAll('.pricing-period');

  // Pricing Data (IDR in thousands/millions)
  const pricingPlans = {
    starter: {
      monthly: '199rb',
      annually: '159rb',
    },
    pro: {
      monthly: '499rb',
      annually: '399rb',
    },
    enterprise: {
      monthly: '999rb',
      annually: '799rb',
    }
  };

  if (!billingToggle) return;

  function updatePrices(isAnnual) {
    if (isAnnual) {
      labelAnnually.classList.add('active');
      labelMonthly.classList.remove('active');

      if (priceStarter) priceStarter.textContent = pricingPlans.starter.annually;
      if (pricePro) pricePro.textContent = pricingPlans.pro.annually;
      if (priceEnterprise) priceEnterprise.textContent = pricingPlans.enterprise.annually;

      periodLabels.forEach(label => {
        label.textContent = '/bln (ditagih tahunan)';
      });
    } else {
      labelMonthly.classList.add('active');
      labelAnnually.classList.remove('active');

      if (priceStarter) priceStarter.textContent = pricingPlans.starter.monthly;
      if (pricePro) pricePro.textContent = pricingPlans.pro.monthly;
      if (priceEnterprise) priceEnterprise.textContent = pricingPlans.enterprise.monthly;

      periodLabels.forEach(label => {
        label.textContent = '/bulan';
      });
    }
  }

  // Event listener for toggle switch
  billingToggle.addEventListener('change', (e) => {
    updatePrices(e.target.checked);
  });

  // Event listener for clicking labels
  if (labelMonthly) {
    labelMonthly.addEventListener('click', () => {
      billingToggle.checked = false;
      updatePrices(false);
    });
  }

  if (labelAnnually) {
    labelAnnually.addEventListener('click', () => {
      billingToggle.checked = true;
      updatePrices(true);
    });
  }
});

// Position size calculator, for buying options only.
(function () {
  var SHARES_PER_CONTRACT = 100;
  var MAX_DOLLARS = 1000000000;

  // Amounts are whole numbers of cents, and the percentage is in hundredths
  // (2% = 200). Whole numbers avoid the tiny decimal errors that could
  // otherwise change the contract count.
  function calculate(accountCents, percentHundredths, premiumCents) {
    var limitCents = Math.floor((accountCents * percentHundredths) / 10000);
    var contractCents = premiumCents * SHARES_PER_CONTRACT;
    var contracts = Math.floor(limitCents / contractCents);
    return {
      limitCents: limitCents,
      contractCents: contractCents,
      contracts: contracts,
      totalCents: contracts * contractCents
    };
  }

  // Turns text such as "10,000.50" into hundredths (1000050).
  // Returns null if it isn't a plain number with at most two decimals.
  function parseHundredths(text) {
    var match = /^(\d+|\d{1,3}(?:,\d{3})+)?(?:\.(\d{0,2}))?$/.exec(text.replace(/[\s$%]/g, ""));
    if (!match || (!match[1] && !match[2])) {
      return null;
    }
    var whole = (match[1] || "0").replace(/,/g, "");
    var decimals = ((match[2] || "") + "00").slice(0, 2);
    return Number(whole) * 100 + Number(decimals);
  }

  function formatMoney(cents) {
    return (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
  }

  function formatShareOfAccount(totalCents, accountCents) {
    var percent = (totalCents / accountCents) * 100;
    if (percent > 0 && percent < 0.01) {
      return "less than 0.01%";
    }
    return percent.toLocaleString("en-US", { maximumFractionDigits: 2 }) + "%";
  }

  // Draws one block per contract, or a single block when there are too many to tell apart.
  function drawBudgetBar(result) {
    var bar = byId("budget-bar");
    var blocks = result.contracts > 10 ? 1 : result.contracts;
    bar.textContent = "";
    for (var i = 0; i < blocks; i++) {
      var block = document.createElement("span");
      block.className = "budget-block";
      block.style.width = (result.totalCents / blocks / result.limitCents) * 100 + "%";
      bar.appendChild(block);
    }
  }

  function byId(id) {
    return document.getElementById(id);
  }

  var fields = [
    {
      id: "account",
      max: MAX_DOLLARS * 100,
      message: "Enter an amount above 0, up to 1 billion, such as 10,000."
    },
    {
      id: "percent",
      max: 100 * 100,
      message: "Enter a percentage above 0, up to 100, with at most two decimals, such as 2."
    },
    {
      id: "premium",
      max: MAX_DOLLARS * 100,
      message: "Enter a price of at least 0.01, in dollars and cents, such as 0.80."
    }
  ];

  // Returns the field's value, or null if it is empty or not usable.
  function readField(field) {
    var value = parseHundredths(byId(field.id).value);
    return value !== null && value > 0 && value <= field.max ? value : null;
  }

  function showError(field, visible) {
    byId(field.id + "-error").textContent = visible ? field.message : "";
    byId(field.id).setAttribute("aria-invalid", String(visible));
  }

  function showResult() {
    var values = fields.map(readField);
    var complete = values.every(function (value) {
      return value !== null;
    });
    byId("main-result").hidden = !complete;
    byId("result-details").hidden = !complete;

    if (!complete) {
      byId("result-note").textContent = "Fill in all three numbers to see your result.";
      return;
    }

    var result = calculate(values[0], values[1], values[2]);
    var count = result.contracts.toLocaleString("en-US");
    byId("result-count").textContent = count;
    byId("result-count").classList.toggle("is-long", count.length > 5);
    byId("result-unit").textContent = result.contracts === 1 ? "contract" : "contracts";
    byId("result-note").textContent =
      result.contracts === 0
        ? "One contract costs " + formatMoney(result.contractCents) +
          ", which is more than your " + formatMoney(result.limitCents) +
          " limit. This option is too expensive for the risk you chose."
        : "This is the most you can buy while staying within your limit.";
    byId("risk-limit").textContent = formatMoney(result.limitCents);
    byId("contract-cost").textContent = formatMoney(result.contractCents);
    byId("total-risk").textContent = formatMoney(result.totalCents);
    byId("account-share").textContent = formatShareOfAccount(result.totalCents, values[0]);
    drawBudgetBar(result);
  }

  fields.forEach(function (field) {
    var input = byId(field.id);
    // While typing: refresh the result, and clear an error once it's fixed.
    input.addEventListener("input", function () {
      if (readField(field) !== null) {
        showError(field, false);
      }
      showResult();
    });
    // After leaving the field: point out a problem, without interrupting typing.
    input.addEventListener("change", function () {
      showError(field, readField(field) === null);
    });
  });

  // Browsers may refill the fields after a reload or the Back button.
  window.addEventListener("pageshow", showResult);
})();

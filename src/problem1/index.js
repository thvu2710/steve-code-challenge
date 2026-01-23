// for-loop
var sum_to_n_a = function (n) {
  n = Math.trunc(n);
  if (n <= 0) {
    return 0;
  }

  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
};

// recursive
var sum_to_n_b = function (n) {
  n = Math.trunc(n);
  if (n <= 0) {
    return 0;
  }
  return n + sum_to_n_b(n - 1);
};

// Gauss formula
var sum_to_n_c = function (n) {
  n = Math.trunc(n);
  if (n <= 0) {
    return 0;
  }

  return (n * (n + 1)) / 2;
};


(function main() {
//   console.log(sum_to_n_a(100));
  console.log(sum_to_n_b(3));
//   console.log(sum_to_n_c(100));
})();

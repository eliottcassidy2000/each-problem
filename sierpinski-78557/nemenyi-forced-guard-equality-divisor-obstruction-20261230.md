# The signed-guard equality obstruction for 21,181

Dec 30 2026. This is a lower bound on finite periodic prime covers, NOT a proof of the Sierpiński minimum. The five remaining multipliers are recorded in [PrimeGrid's project notice](https://primegrid.com/forum_thread.php?id=13913); the classic seven-prime cover proves that 78557 is a Sierpiński number. The signed-prime CRT budget in the [archive](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/sierpinski-signed-prime-crt-neighbor-ledger.md) is sharpened here by classifying equality before taking arithmetic constraints.

## Minimal budget implies a finite divisor bank

Let a signed exponent e have prime value p (k*2^e+1 for e>=0, k+2^(-e) otherwise). Write d=ord_p(2), P=lcm of the orders of a hypothetical covering bank. Necessarily p belongs to the bank, since n=e mod P can be chosen positive. For each prime r|d, digit j=1,...,v_r(d) and a=1,...,r-1, choose a CRT address modulo P with all coordinates equal to e except the r-coordinate, which has first difference a at digit j. Every bank prime seeing that address has first mismatch exactly (r,j,a) from e, and cannot see a different such singleton address. Thus the cardinality bound is B=1+sum_r (r-1)v_r(d).

**Equality lemma.** If there are exactly B primes, every order divides d. More precisely the unique prime for (r,j,a) has order dividing r^j*d/r^v_r(d), with r-adic valuation j.

Proof: in equality, every non-p prime is assigned to exactly one of these singleton signatures. Let C be the FULL cylinder of numbers having first r-coordinate mismatch a at digit j, and agreeing with e modulo all other primary factors of d. This is one class modulo M=r^j*d/r^v_r(d), hence M|P. No assigned prime of another signature can cover any element of C: its own mandatory mismatch is within d at a different named digit or coordinate. Nor can p. The unique assigned prime must cover ALL of C, forcing its order to divide M (use two consecutive addresses in C), and its r-valuation is exactly j. QED.

This is more restrictive than merely placing a prime at each isolated CRT witness. There is a finite cover equality certificate using only primes dividing 2^d-1. A candidate may fail that equality test even when the isolated witness counting inequality has no slack.

## Application to 21181

At e=-28 the signed value p=268456637 is prime and d=p-1=28r, r=9587737 prime. Thus B=9587745 (the existing archive bound). Equality requires at least r distinct primes with order divisible by r (p plus r-1 labels at its only r digit), ALL dividing 2^(28r)-1. These primes are of the form 1+2rj. In increasing order q_i>=1+2ri. For the first ceil(r/2) primes q_i>2^24 because r>2^23; for the remaining floor(r/2), q_i>r^2>2^46. Hence product q_i >2^(24 ceil(r/2)+46 floor(r/2)) > 2^(28r)-1, contradiction. Therefore at least **9,587,746** primes are needed for a finite cover of 21,181. Unlike a union bound, this rules out equality even with arbitrarily large permitted individual periods. It does not rule out larger banks.

Exact certificate:
```js
function fs(n){let a=[];for(let d=2n;d*d<=n;d++)if(n%d===0n){a.push(d);while(n%d===0n)n/=d}if(n>1n)a.push(n);return a}
function pow(a,b,n){let z=1n;for(;b;b>>=1n,a=a*a%n)if(b&1n)z=z*a%n;return z}
const r=9587737n,p=268456637n,d=28n*r;
if(21181n+(1n<<28n)!==p||fs(p).join()!==String(p)||fs(r).join()!==String(r)||p-1n!==d||pow(2n,d,p)!==1n||fs(d).some(q=>pow(2n,d/q,p)===1n))throw Error('guard');
if(r<=2n**23n||24n*((r+1n)/2n)+46n*(r/2n)<=28n*r)throw Error('height');
```

For equality in an abstract cover, the remaining question is a finite directed blocking graph on digit signatures. A row may constrain prefixes in other primary coordinates; it covers a compatible set of active signatures iff none of its required zero prefixes is violated. So each compatible nonempty set of signatures must contain a vertex with no outgoing blocking edges. This gives a directed-cycle obstruction with at most one selected signature per primary coordinate, not a blanket tournament transitivity assertion.

Connections: the [large-order fiber budget](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/sierpinski-five-candidates-large-order-fiber-cover-bound.md) distinguishes full fibers from a point; [signed guard packing](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/cauchy_sierpinski_signed_cover_prime_packing_20261213.md) forces distinct witnesses; [Rule90 internal clocks](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/weil-paper-digest-sierpinski-seams-moore-and-observers.md) separate a finite observer from the physical divisibility certificate. No unrestricted primality statement follows.

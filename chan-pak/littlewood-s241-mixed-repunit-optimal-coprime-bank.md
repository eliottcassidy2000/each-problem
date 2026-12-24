# S241: optimal mixed-sign repunit bank replaces exponential Fermat cost

Archive pass 141/5413, index 5290. Inherit [THM-5103](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5103-faithful-fermat-path-count-arithmetic-and-sharp-coprime-bank-cost.md): pairwise-coprime realized path counts faithfully encode multiplication, divisibility, numerical gcd/lcm, and coprimality, with sharp exponential bank cost 2^k−1+2k within the PLUS endpoint-reversal family. Inherit [THM-4748 Fibonacci fan](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4748-two-reversed-arcs-exact-path-counts-the-seven-mod-eight-lines-and-the-mersenne-side-three-arcs-from-transitivity.md), realizing both signs 2^a±1 with a+2 vertices (minus a>=4, plus a>=1; minus a=2 is C3 on3, minus a=3 impossible). No Mersenne or Fermat primality assumed.

**Theorem (sharp in this MIXED family).** Form the two increasing exponent lists

    A = 1,2,4,8,16,32,...                     (plus)
    B = 5,7,9,11,13,17,19,23,...               (minus: odd primes >=5 plus 9).

Merge in increasing numerical order and take the first k entries a_i with their signs. Their strong gadgets have pairwise coprime Hamilton counts. The minimum total order of ANY bank of k pairwise-coprime counts realized by the specified signed repunit gadgets is exactly

    2k + sum_{i=1}^k a_i.

Its minimum maximal order is likewise a_k+2. Except for the equivalent C3 representation as 2²−1 instead of 2¹+1, this is the unique minimizing exponent/sign set for total order. The exponent9 in the minus list is essential: the forbidden Mersenne count7 at exponent3 forces the least usable power of the prime3 to be9. The asymptotic is (1/2+o(1))k² ln k total order and (1+o(1))k ln k maximal order by the classical prime number theorem, exponentially cheaper than the all-plus bank.

## 1. Exact coprimality constraints

For positive a,b, gcd(2^a−1,2^b−1)=2^gcd(a,b)−1 by the ordinary Euclidean step. Thus two minus counts are coprime iff their exponents are coprime.

For two plus counts the source proves coprimality iff the 2-adic valuations of their exponents differ.

For cross signs gcd(2^a+1,2^b−1) is 2^g+1 if b/g is even, else1, g=gcd(a,b); equivalently they conflict iff v2(b)>v2(a). Proof: any common odd prime has order of 2 dividing both2a and b, but not a. If v2(b)<=v2(a), any common root's order divides a, impossible. Otherwise a/g odd, b/g even and gcd(a/g,b/g)=1. In the quotient by the common odd divisor, 2^g has odd power -1 and even power +1, hence equals -1 by Bezout on the exponents, and conversely 2^g+1 divides both. This does not require primality of either repunit.

So any odd minus exponent is automatically compatible with every plus exponent. At most one even minus exponent can occur, since two even exponents share gcd>=2. If a bank uses an even minus exponent b, all plus valuations are at least v2(b)>=1. Replace that gadget by plus exponent1 (C3), coprime to every other plus and to all the remaining odd minus counts. Its order is no larger, strictly smaller unless b=2. It was not already present. Thus an optimal bank may always be taken in the odd-minus/plus grammar.

## 2. Sharp optimization within each sign and merging

Suppose k_+ of the gadgets are plus. Their distinct nonnegative valuations give the componentwise lower bound on sorted exponents: 1,2,4,...,2^(k_+-1). Equality in total order forces exactly those exponents. This is S241's original argument.

Suppose k_- of the gadgets are minus with odd exponents>=5. Pairwise coprimality of exponents lets us choose a distinct prime divisor p of each exponent, since their prime supports are disjoint. If p>=5, the exponent is at least p; if p=3 it is at least9 (odd multiples below9 are only3, forbidden). Consequently each exponent dominates a distinct member of list B, and their sorted values dominate the initial k_- entries of B. These initial entries are pairwise coprime as exponents (9 uses prime3), so the bound is attained and equality forces those exact exponents. This also handles composite exponents without assuming they themselves are prime.

Cross signs do not interfere for odd minus exponents. Minimizing at fixed k_+,k_- gives the two list prefixes, and minimizing their joint sum or maximum for k total picks the k smallest entries of the merged list. All entries are distinct, so total-order minimization uniquely fixes the signs/exponents aside from the C3 convention. Both objectives attain the displayed values.

Up to exponent Y there are pi(Y)+O(log Y) eligible entries; the extra dyadic powers number O(log Y), plus the one replacement9. By PNT, a_k~k ln k and the sum of the initial k entries ~k² ln k/2 (partial summation of primes; dyadic sum O(a_k) is lower order). This proves the asymptotic within the physical family. It says nothing about a lower bound for arbitrary tournament gadgets, which could conceivably do much better.

## 3. Consequence for arithmetic encoding

Use the ordered gadgets as weights w_i on the first k ordinary prime coordinates. Join e_i copies ordinally for input n=prod p_i^e_i. Pairwise-coprime w_i>1 gives exactly the faithful embedding of THM-5103, now with this dramatically smaller bank. Multiplication, gcd, lcm, divisibility and coprimality all follow from splitting the exponent vectors. Recover each exponent by repeated exact division by the known w_i, no need to factor them. For an unbounded countable bank take the entire merged list; every weight has a finite known gadget. The component-count arithmetic is still in an ordinal sum, not asserted to be a strong realization of every product. The individual generators are strong.

The first weights are 3,5,17,31,127,257,511,2047,... . Some are composite (511=7*73,2047=23*89); their pairwise coprimality does not depend on any primality hypothesis. In particular this does not say there are infinitely many prime Mersenne numbers, or exactly five Fermat primes.

## 4. Exact controls and numerical comparison

The first12 gadgets and total/max cost comparisons to the old bank:

{
  "small": [
    {
      "a": 1,
      "sign": "+",
      "order": 3,
      "w": "3"
    },
    {
      "a": 2,
      "sign": "+",
      "order": 4,
      "w": "5"
    },
    {
      "a": 4,
      "sign": "+",
      "order": 6,
      "w": "17"
    },
    {
      "a": 5,
      "sign": "-",
      "order": 7,
      "w": "31"
    },
    {
      "a": 7,
      "sign": "-",
      "order": 9,
      "w": "127"
    },
    {
      "a": 8,
      "sign": "+",
      "order": 10,
      "w": "257"
    },
    {
      "a": 9,
      "sign": "-",
      "order": 11,
      "w": "511"
    },
    {
      "a": 11,
      "sign": "-",
      "order": 13,
      "w": "2047"
    },
    {
      "a": 13,
      "sign": "-",
      "order": 15,
      "w": "8191"
    },
    {
      "a": 16,
      "sign": "+",
      "order": 18,
      "w": "65537"
    },
    {
      "a": 17,
      "sign": "-",
      "order": 19,
      "w": "131071"
    },
    {
      "a": 19,
      "sign": "-",
      "order": 21,
      "w": "524287"
    }
  ],
  "rows": [
    {
      "k": 1,
      "cost": 3,
      "oldCost": "3",
      "max": 3
    },
    {
      "k": 2,
      "cost": 7,
      "oldCost": "7",
      "max": 4
    },
    {
      "k": 3,
      "cost": 13,
      "oldCost": "13",
      "max": 6
    },
    {
      "k": 4,
      "cost": 20,
      "oldCost": "23",
      "max": 7
    },
    {
      "k": 5,
      "cost": 29,
      "oldCost": "41",
      "max": 9
    },
    {
      "k": 6,
      "cost": 39,
      "oldCost": "75",
      "max": 10
    },
    {
      "k": 7,
      "cost": 50,
      "oldCost": "141",
      "max": 11
    },
    {
      "k": 8,
      "cost": 63,
      "oldCost": "271",
      "max": 13
    },
    {
      "k": 9,
      "cost": 78,
      "oldCost": "529",
      "max": 15
    },
    {
      "k": 10,
      "cost": 96,
      "oldCost": "1043",
      "max": 18
    },
    {
      "k": 20,
      "cost": 435,
      "oldCost": "1048615",
      "max": 49
    },
    {
      "k": 30,
      "cost": 1154,
      "oldCost": "1073741883",
      "max": 91
    }
  ]
}

All 435 pairwise gcds of the first30 weights were computed exactly using arbitrary-precision integers; every gcd=1. The physical plus and minus witnesses are inherited from THM-4748, not fabricated numerical values. The optimization proof is mathematical for all k, not an empirical cost comparison.

## Dictionary

S241's private-prime arithmetic, S218 hypergraph divisor supply, S219 Fermat factor separator, and S240 actual cyclic-product symmetry: prime supports are the hidden resource, and the sign of the repunit tells whether coprimality uses disjoint valuation strata or disjoint exponent atoms. The 3->9 substitution is a concrete trace of the forbidden tournament value7, not a claim that 7 is arithmetically impossible elsewhere. Gauss's sparse-reversal lower resource bound and more efficient positive history emphasize cost: this result trades three reversed arcs for a polynomial rather than exponential bank order. No unrestricted Chan–Pak claim.

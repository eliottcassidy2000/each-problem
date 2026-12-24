# S307: prime-power orbit folds over the integers and at every p-adic depth

Source [S307 orbit fold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session307_symmetry_and_collatz_20261113/ORBIT_FOLD.md). Its mod-p falling-factorial law is the first level of an exact higher-depth observer. Use the ordinary cover-count polynomial C_T(z)=Σ c_k z^k, where c_k is the number of unordered spanning covers by k nonempty directed paths.

Let g have order p^a. For 0≤b≤a write h_b=g^(p^b), F_b for its fixed-vertex set and D_(b,e) for its phase-weighted quotient on vertex orbits of length p^e. As in S307, let W_D be the weighted unordered path-cover polynomial including W_empty=1. Define
```
J_b(z)=C_{T[F_b]}(z) ∏_{e≥1} W_{D_(b,e)}(z^{p^e}).
```
This is an **integer** equality with the enumerator of covers fixed by h_b. Directed path rigidity means a path in an h_b-orbit of size p^e contains exactly vertices in length-p^e vertex orbits, at most one vertex from each. Its representative first phase can be pinned, and all subsequent phases are counted by the quotient edge weights. Each translated path orbit contributes p^e paths. This is the archived fixed-cover bijection before reducing or changing basis. For b=a, h_a=1, so J_a=C_T.

Under g, a cover lies in an orbit of size p^b precisely when fixed by h_b but not h_(b−1). Hence
```
J_b−J_(b−1) is coefficientwise divisible by p^b (b≥1);
(J_b−J_(b−1))/p^b counts the exact cover orbits of size p^b.
```
All these coefficients are nonnegative. In particular C_T ≡ J_(k−1) mod p^k for 1≤k≤a+1. The same congruences hold after the integral linear basis transform z^j→(t)_j, but not by multiplying falling factorials in characteristic p^k. This is a genuine higher-prime-power fold with no assertion that a mod-p polynomial determines the missing digits.

## A universal coefficient valuation fence

Let p^e be the smallest vertex orbit length of g, with e≥1 (no fixed vertices). Under h_b for b<e every vertex orbit length is divisible by p^(e−b). Every invariant path cover must then have k divisible by p^(e−b). Equivalently a g-orbit of k-path covers of size p^b must satisfy b+v_p(k)≥e. Thus for all k≥1,
```
v_p(c_k) ≥ max(0,e−v_p(k)).
```
This is an integer divisibility statement about the individual unordered path-cover coefficients, not just evaluations of the path-color polynomial. For a regular cyclic action of order n=p^a it is sharp at k=n−1: c_(n−1)=binom(n,2) has valuation a. More generally for actions with shorter tiers use the literal J_b criterion: if k cannot be expressed as a number of paths on F_b plus the sum of p^e times permitted quotient path counts, its coefficient in J_b vanishes, forcing p^(b+1)|c_k. This is sound even if there are fixed vertices, and does not treat coupled tiers as independent in the *full* integer C_T.

Replay: 416 exact coefficient congruences across all circulant tournaments of orders 3,5,7,9, compared independent subset path/cover DP to weighted quotient DP for each subgroup. Example n9 with consecutive negative increments:
```json
[{"b":0,"C":[0,3267,21537,42279,36450,16119,3906,522,36,1],"F":[0,0,0,0,0,0,0,0,0,1]},{"b":1,"C":[0,3267,21537,42279,36450,16119,3906,522,36,1],"F":[0,0,0,15,0,0,9,0,0,1]}]
```
Three archive roots: S307 mod-p orbit tiers; S299 factorial petal symmetry; S306 unimodular weighted probes. Hadamard S5964 order mark mod16 and Parmenides' fourth-rainbow index three both reinforce keeping actual integer lifts rather than inferring higher digits from the leading reduction. This is a cover symmetry obstruction, not a proof of Chan–Pak or Collatz.

# S199 continuation: exact unit-deletion word capacity for positive linear readouts

**Proved:** the total number of physical deletion-one source *words* below a positive linear target has a precise logarithmic coefficient and O(sqrt(X)) error. This sharpens the earlier upper bound for distinct balanced counts, including an exact forced-density deficit. It is not an exact distinct-value density or an all-order four-block coverage proof.

Source: [S199 hidden structure, binary block compiler and density obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session199/hidden-structure/PROOF.md). Its all-order identification of physical d=1 sources with O/Z words from t and its formula for g(U) are inherited. The earlier Theorem 3 bounds the distinct balanced support by cX with c=0.431166447... from a cone split. The new result computes the entire word capacity, which permits collisions and therefore strengthens the upper bound for distinct outputs.

## 1. Uniform binary-reversal approximation

Write a source word of length k with chronological epsilon_i=1 for Z, 0 for O, and B=2^k. Its cover count u is exactly in (B,2B], one word per integer. For the empty word u=2. Let
```
y(u) = sum_(i=0)^(k-1) epsilon_i 2^(i-k) = A/B,
```
the reversed order of the complement of the low k binary digits of u-1. As in S199, before each letter i write U_i for the current cover. Each update U->2U-epsilon allows the exact backward relation
```
U_i = u/2^(k-i) + theta_i,  0<=theta_i<1.
```
The D-increment at a Z is U_i-E_i, where E_i is either zero or one for these d=1 sources. Summing from initial D=1,
```
g(u)=u y(u)+err(u),  |err(u)|<=k+1=O(log u).
```
The reversal reading retains positional order; this bound does not assert the exact pair interaction correction vanishes.

Fix h<=k and let y_h be the first h binary digits of y. Then 0<=y-y_h<2^-h. As u traverses any complete residue bank modulo 2^h, y_h traverses the grid 0,1/2^h,...,(2^h−1)/2^h exactly once, because bit reversal and complementation are bijections. This is the finite named digit observation that permits independent averaging of high magnitude and low phase.

## 2. Exact positive capacity theorem

Fix real a>0,b>0; define
```
C_(a,b)(X)= #{u>=2 integer: a u + b g(u) <= X}.
```
Then
```
C_(a,b)(X) = [log((a+b)/a)/b] X + O_(a,b)(sqrt(X)).
```
In particular this counts physical source words indexed by u, not distinct target values, and not multiple rooted presentations of a given u. For b=0 the exact leading coefficient is 1/a.

Proof: all eligible u<=X/a. Choose h=floor((log_2 X)/2), m=2^h. The u<=m range contributes O(m). For u>m the binary-reversal approximation with first h reversed bits applies. In each residue class u modulo m fix y_h; compared with the simple inequality u(a+b y_h)<=X, actual readout differs by at most O_(a,b)(X/m+log X) uniformly for u<=X/a. Hence the relevant threshold u changes by at most O_(a,b)(X/m+log X). An interval cut in a single residue class has count equal to its length divided by m plus O(1). Summing over m residue classes shows that the total equals
```
(X/m) sum_(j=0)^(m-1) 1/(a+b j/m)
+ O_(a,b)(m+X/m+log X).
```
The Riemann sum approximates the integral over [0,1] with error O_(a,b)(1/m) because the integrand is Lipschitz. The integral is log((a+b)/a)/b; m is comparable to sqrt(X), proving the claim. Small u and endpoint conventions only change the O(sqrt X) term.

This yields the **exact total capacity coefficient** for the balanced readout (a,b)=(2,1):
```
C_(2,1)(X)=log(3/2) X+O(sqrt X).
```
Thus distinct balanced deletion-one targets, all odd, number at most this; among odd targets, the forced absent fraction is **at least 1−2log(3/2)=0.1890697838...**, improving S199's 0.13766710... . The new coefficient concerns word multiplicity; collisions can make the missing fraction larger.

## 3. Phase-conditioned capacity

Fix any residue u mod 2^r. Its corresponding first r digits of y specify a dyadic interval I=[j/2^r,(j+1)/2^r). For fixed r, repeat the same residue proof summing only the phase cells in I. Then
```
#{u>=2:u in that residue, a u+b g(u)<=X}
= X int_I dy/(a+b y)+O_(a,b,r)(sqrt X).
```
Unlike an approximate cone count, this preserves the full named dyadic suffix. In particular odd u have low digit of u-1 equal to zero, so reversed complement begins with one and I=[1/2,1); these are the strong unit sources. Even u have I=[0,1/2); these are weak as in the inherited dictionary. Balanced word capacities are therefore log(6/5) X for strong prefixes and log(5/4) X for weak, up to O(sqrt X), summing to log(3/2) X. This is a side-of-diagonal distinction, not the density of attained positive target values in either phase.

## 4. Finite controls and scope

The exact recurrence was replayed for u<=1,000,000. At X=1,000,000 the balanced word count is 405,475 versus its limiting main term 405,465.108...; strong word count 182,331, weak 223,144; distinct readouts 213,872 (the archive adds the singleton 3 separately). No finite fit is used in the proof, and the substantial multiplicities explain why exact distinct coverage remains harder.

The structural crosswalk is S199's ordered caterpillar and reverse binary pair correction, the older THM-3435 dyadic-fibre phase inheritance, and S183's signed bit-reversal limiting law. The contemporary KPS S19 multiplicity-capacity integral, KPS S20 disjoint-depth logarithmic density and S153 affine-bank oscillation distinguish different averaging regimes; here consecutive u indices fill all magnitude intervals, which is why the ordinary *word* capacity has a single limiting coefficient. S5982's missing digit-count mark reinforces that this word capacity cannot be identified with the number of distinct outputs. No assertion on one/two/three-root-change sufficiency is made.

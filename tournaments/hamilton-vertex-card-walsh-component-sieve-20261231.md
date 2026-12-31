# S3 transfer: the exact vertex-card attenuation and Walsh-support sieve for Hamilton counts

Source: [mac-mini June 15 S3](https://github.com/eliottcassidy2000/math/commit/c43138e117687ed11f987ed0530472a71dc2b83b), [THM-512](https://github.com/eliottcassidy2000/math/blob/c43138e117687ed11f987ed0530472a71dc2b83b/01-canon/theorems/THM-512-the-arrow-condorcet-bridge-and-the-mobius-sieve.md), HYP-2534 and OPEN-Q-102. The source asks for a multi-vertex sieve for H and relates it to the Walsh degree. The exact missing register is the number of nontrivial path components at each degree, not just the degree. This also corrects the sign of the source's anchored triangle-sieve exception.

## 1. Degree and physical support are separate

Write S for the skew +/-1 adjacency and set, for n>=1,
```
P_T(t) = (1/n!) sum_{permutations pi} product_{i=1}^{n-1}(1+t S_{pi_i,pi_(i+1)}).
H(T) = n! P_T(1)/2^(n-1).
```
P_T(t) is the mean-normalized Hamilton count under independent arc noise of correlation t (for real |t|<=1), equivalently its Walsh polynomial. Expand the product. A nonzero monomial is an undirected linear forest F with k edges, and every nontrivial path has even edge length: reversing any odd-length block cancels its terms. With c nontrivial components, each even path may be oriented in either direction with the same sign. Contracting its blocks gives 2^c(n-k)! permutations for the fixed forest. Thus
```
P_T(t) = 1 + sum_{k even>=2} t^k sum_F 2^c sign_T(F)/(n)_k.
```
Here (n)_k is the falling factorial, sign_T(F) is the product of S along arbitrarily oriented component paths, and F uses exactly k+c physical vertices. In particular the vertex-support size is not the Walsh degree. Denote the full inner contribution for given k,c by B_(k,c)(T), with c=1,...,C=min(k/2,n-k).

## 2. Exact average-card attenuation and inversion

For a uniformly selected m-subset U of vertices let f_k(m)=[t^k]E P_(T[U])(t). For m>=k>=2 even,
```
f_k(m) = sum_{c=1}^C B_(k,c)(T) binom(m-k,c)/binom(n-k,c).
```
Proof: a fixed forest lies in U with probability (m)_(k+c)/(n)_(k+c), interpreted as zero if m<k+c. Its coefficient inside the card is 2^c sign/(m)_k. Relative to the full board this is exactly (m-k)_c/(n-k)_c, giving the stated binomial ratio. The empty degree is constant 1.

This is a literal triangular Newton transform. Evaluating the average card level at m=k,k+1,...,k+C gives
```
B_(k,c)(T) = binom(n-k,c) Delta^c f_k(k),
Delta^c f_k(k) = sum_{j=0}^c (-1)^(c-j) binom(c,j) f_k(k+j).
```
In particular all degree-k components are recovered from card sizes at most 3k/2 (or n, whichever is smaller). The maximum physical support 3k/2 is attained by k/2 disjoint wedges whenever n permits. The data here are *noise-degree coefficients of averaged induced cards*, not simply their unweighted H values. Individual card supports can also be retained as follows.

## 3. Named Möbius sieve, exact and sharp scope

Remove the size denominator: on a card U put L_k(U)=(|U|)_k[t^k]P_(T[U])(t) for |U|>=k, and L_k(U)=0 otherwise (k>=2). This is an additive sum over named forests with support contained in U, each weight 2^c sign_T(F). Consequently
```
sum_{V subseteq U}(-1)^(|U|-|V|) L_k(V)
= sum_{F: supp(F)=U, |E(F)|=k} 2^c sign_T(F).
```
The alternating sum for a nonempty deletion bank D obeys
```
sum_{nonempty A subseteq D} (-1)^(|A|+1) L_k(V(T) minus A)
= L_k(V(T)) - sum_{F: D subseteq supp(F), |E(F)|=k} 2^c sign_T(F).
```
Indeed each forest is counted 1 when D contains a vertex outside its support and 0 otherwise. In particular it is exact whenever |D|>min(n,3k/2). This is the correct vertex Möbius sieve for each homogenized Walsh shell. For c3, the identical additive proof charges each triangle once or zero times; at n=4, D an all-deletable triple, the sieve equals c3(T) **minus**, not plus, the indicator that D is cyclic. Root dominating the cyclic triple gives an immediate counterexample to the archived plus sign: c3=1, every nonempty deletion in D kills it.

For even k with k+1<=n<=3k/2, there is a spanning forest of even paths: take c=n-k components with positive even edge lengths summing to k (for example c-1 length-2 paths and one with the remaining even length). Its Walsh character has nonzero coefficient but cannot appear in any function of a proper induced card. Therefore **no fixed linear combination of proper induced-card observables, even arbitrary functions of those cards, reconstructs the full level k in this regime**. For n>3k/2, the homogenized sieve or the triangular average-card inversion reconstructs the shell entirely from proper cards. This gives an exact support threshold instead of identifying vertex-deletion depth with arc-degree.

For H itself the same linear obstruction holds at every odd n>=3 (one spanning even path) and every even n>=6 (two paths on 3 and n-3 vertices). The n=4 exception is H=1+2c3, verified by its Walsh expansion or the odd-cycle packing formula. It equals sum of the four 3-card H values minus 3. Orders 1 and 2 are constant. These statements concern linear reconstruction on the full labeled tournament cube, not nonlinear reconstruction, adaptive algorithms, or the classical tournament deck conjecture.

## 4. Checks and scope

Direct permutation-polynomial expansion on 60 boards at orders 3,...,7 (the transitive board and 11 seeded random boards at each order), enumerating every induced card, checked 1,152 exact integer cross-multiplied component attenuation comparisons. Odd-run terms canceled at each degree. Independent mathematical review confirmed the forest probability, finite-difference inverse, and spanning-character obstruction. This resolves the size-normalized vertex-sieve question with a physical support correction. Noise smoothing P_T(t) is a conditional expectation depending on the named board, not the scalar autocorrelation Stab_t(f) of a fixed Boolean aggregation rule; no identification of forbidden H values with Arrow stability spectra follows.

# Joint valuation law for an arbitrary finite Sierpiński covering bank

2026-12-31. Extends the [one-live-child lifting law](https://github.com/eliottcassidy2000/each-problem/commit/38b5fc48969d6dd921725639bae855e7bb10488d) to jointly marked prime powers, and quantifies the normalized [run-packet action](https://github.com/eliottcassidy2000/each-problem/commit/caf0102949ab61af8566cb46d9c7e91366be51e6).

Let k be a fixed positive odd integer, S a finite set of distinct odd primes coprime to k, and M=lcm_{p in S} ord_p(2). Put c_p=v_p(2^M-1). For n=r+Mt, 0<=r<M, define b_p(r)=min(c_p,v_p(k2^r+1)). If b_p<c_p, the valuation stays exactly b_p for every t. If b_p=c_p, the valuation has conditional law c_p+G_p where P(G_p=j)=(p-1)/p^(j+1) for j>=0. These latter variables are mutually independent in natural density on the progression, with the former deterministic coordinates.

Proof: C=2^M has v_p(C-1)=c>=1. The difference between F(t)=k2^r C^t+1 and F(s) has valuation c+v_p(t-s) by LTE (p odd). If v_p(F(0))<c, every change is divisible by p^c and cannot alter the leading valuation. Otherwise F(t) is always divisible by p^c; the map F(t)/p^c modulo p^j preserves exact residue equality of t modulo p^j. It is an injection of p^j residues into p^j residues, hence bijective. Consequently one class gives valuation at least c+j, exactly p^{-j} conditional density. For a finite bank of threshold constraints, CRT on t over the distinct primes multiplies densities exactly. Taking finite differences proves the joint distribution at all exact values, and tight geometric tails establish the joint natural density law. This handles the subtle case p dividing M rather than falsely assuming all c_p=1.

The joint probability generating function is therefore
(1/M) sum_{r=0}^{M-1} prod_p f_{p,r}(z_p),
where f=z^b for b<c and f=z^c*(p-1)/(p-z) for b=c. It describes the exact correlations of the whole bank, not merely the marginal valuation frequencies.

**78557 application.** For the seven cover primes 3,5,7,13,19,37,73, M=36 and c=(3,1,1,1,1,1,1). The 36 direct residue checks give exactly one covering prime on 23 residues, exactly two on 13, never three, never zero. For p=3 the deterministic v3=1 occurs on r=0,2,6,8,12,14,18,20,24,26,30,32; v3=2 on r=4,16,22,34; r=10,28 have v3>=3 and geometric additional law. The other six have v=0 off their covering classes and independent geometric valuations starting at 1 on them.

For each r let A_r={p: k2^r+1 divisible by p}. For p!=3 in A_r the chance v>=2 is 1/p; for 3 in A_r it is exactly 0 or 1 according to whether b_3=1 or >=2. Let f_{p,r} denote this probability (distinct from the generating functions above). Thus
density(all covering primes square-divide)=(1/36) sum_r prod_{p in A_r} f_{p,r}
= 4881778/70050435 =0.06968947444794597... .
Equivalently the density where at least one available covering prime has exact valuation one is 1 minus this number, about 93.03%. The density where *none* of the seven cover primes square-divides is
(1/36) sum_r prod_{p in A_r}(1-f_{p,r})
=105168989/140100870=0.7506662092819266... .
The latter is only squarefreeness with respect to the seven-prime bank, not global squarefreeness. The event at least one covering prime exists is identically true. All fractions were evaluated with exact rational arithmetic. The offset a+33 in the tournament realization changes no natural densities.

This precisely quantifies how often a normalized witness action can be limited to a prime rather than higher prime powers, and how often every available prime carries additional valuation. It uses the actual covering law; it cannot establish prime witnesses for the five smaller candidate coefficients or the minimality of 78557.

Three archive lenses: [fixed residue return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151).

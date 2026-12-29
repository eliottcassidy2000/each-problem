# S256 / transfer 626: finite-gap Chan–Pak monoids have Davenport-sized prime lanes
2026-12-29. Chronological index 5273, opus S87 ([source](https://github.com/eliottcassidy2000/math/commit/a3267e1c21a4a9129ee5c91f126e15874374d676), THM-4950). The archive classified the binary and ternary atom lanes. We give an all-base finite-gap compiler and its sharp arithmetic asymptotic. The count is of necessary strong-realisation targets, not a proof of their realisability.

## Exact finite template theorem
Fix b>=2. Let M={positive integers congruent to 1 mod b}, F a finite subset of M\{1}, and assume M'=M\F is closed under multiplication. Let S be the primes dividing members of F. Let G=(Z/b)^* and D=D(G) the maximum length of a minimal product-one sequence in G (D=1 for the trivial group). The atoms of M are exactly products of primes whose residue multiset is minimal product-one. Thus each has at most D prime factors, counted with multiplicity. This is elementary: a prime factorisation of an M-element is a product-one sequence, and recursively extract minimal product-one subsequences.

For every irreducible v of M', write v=s*p_1*...*p_r, where s is S-smooth, and all p_i are outside S (also coprime to b); repetitions allowed. Then
1. r<=D.
2. For r>0, s is a fixed member of a finite bank: s divides f*a with f in F union {1} and a an S-smooth product of at most D primes. For r=0, the entire v is from a finite bank: Omega(v)<=2D*max(1,max_{f in F}Omega(f))+D (a deliberately loose bound).
3. If r=D, then s is exactly in F union {1}.

Proof: take any decomposition into M-atoms. If two atoms contain outside primes, split one off: both factors contain outside primes, hence neither is in F, a contradiction. Thus all outside primes lie in a single atom a, and the product f of the remaining atoms must be 1 or in F. This proves (1),(2) for r>0, including (3) because an atom containing D outside factors cannot contain any further prime. For r=0 use the maximum prime-factor length L=max(1,max Omega(f)). In any M-atom decomposition of length at least 2L+2, split off L+1 atoms; both pieces have more than L prime factors and are allowed. A sharper universal bound on total prime factor count follows by greedily taking atoms until the first piece exceeds L: it uses at most L+D factors; if the total is >2L+D, the remaining piece also exceeds L. Thus every irreducible has Omega(v)<=2L+D. This sharper estimate implies the stated loose estimate and proves the finite all-smooth bank.

An exact finite algorithm now enumerates s, r and the residue multiplicities m_g of the outside primes (sum m_g=r) subject to s*prod(g^m_g)=1 in G. For each divisor d of s and each submultiset m'_g, test whether d*prod(g^m'_g)=1 in G and whether both factors are nontrivial and permitted. A factor containing even one outside prime automatically avoids F; a factor with no outside prime is literally d or s/d and is tested against F. A template is an atom iff no split passes. This depends only on the prime-residue multiplicities and the finite marked part s, not the identities, order or repetitions of the outside primes. It is a complete lane classifier, not a probabilistic sieve.

## Sharp counting law
For a template with r>=1 outside prime slots and multiplicities m_g, the number of its values <=X is asymptotic to
```
[r/(s*phi(b)^r*prod_g(m_g!))] * X (log log X)^(r-1) / log X.
```
For r=1 this is the prime number theorem in arithmetic progressions (fixed b; e.g. [Maynard's thesis, chapter 1](https://wiki.epfl.ch/tan-tnt/documents/TNT%202014-2015/Maynard_Chap_1.pdf)), with finitely many primes removed. For r>=2, here is a direct Landau-style derivation from the same theorem. Write Y=(X/s)^(1/log log(X/s)). Count products where all but the largest prime are <=Y. The small product q<=Y^(r-1) is X^o(1), so the PNT in the required residue class for the last prime is uniform at X/(sq) with denominator log(X/(sq))~log X. Excluding largest primes <=Y costs O(Y^r)=o(X/log X). The partial summation consequence sum_{p<=Y,p=g mod b}1/p ~ (log log X)/phi(b) gives the small-prime reciprocal product coefficient 1/prod_g((m_g-1[g=h])!), where h is the residue of the largest prime. Coincident small primes cost one convergent reciprocal-square sum and are lower order. Sum over h for which m_h>0, giving sum m_h=r. Finally, products >sqrt(X/s) with two or more primes >Y have largest prime >=(X/s)^(1/(2r)). Its count is bounded by O(X/(sq log X)), and at least one other prime's reciprocal sum over (Y,X/s] is O(log log log X + o(log log X)) by PNT partial summation (indeed o(log log X)); the other r-2 sums are O((log log X)^(r-2)). The remainder is o(main term). Products <=sqrt(X/s) are negligible directly. This proves the formula with repetitions included.

There is always at least one r=D template, s=1, coming from a longest minimal product-one sequence; infinitely many primes in each class by Dirichlet. Therefore
```
# irreducibles of M' <=X ~ K(b,F) X (log log X)^(D-1)/log X
K(b,F)= D/phi(b)^D * sum_{allowed templates with r=D} 1/(s prod_g m_g!).
```
K is a positive rational exactly computable from the finite bank s in F union {1}; all lower slots contribute a lower logarithmic order. In particular every finite-gap candidate spectrum has an asymptotically zero-density but infinite strong-realisation target bank. Whenever the true H_b spectrum is the proposed M', multiplicativity over ordinal sums shows it suffices and is necessary to realise every irreducible strongly, as in THM-4950. The asymptotic statement itself does not assume the conjectured spectrum is achieved.

## Binary and ternary exact leading constants
- b=2, F={7,21}. D=1, longest lanes have s=1 and 7 only; s=21 splits into 3 times 7p. Leading coefficient 1+1/7=8/7. The finite atoms 3,49,63,343 do not affect the asymptotic. Thus A_2(X)~(8/7)X/log X.
- b=3, F={10,31}. D=2, the only two-slot sequence is two primes of residue 2. The s=1 and s=31 templates pass; s=10 fails by splitting 2p * 5q. The coefficient is 2/(2^2*2!)*(1+1/31)=8/31. Thus A_3(X)~(8/31)X log log X/log X. The additional prime and fixed-prime lanes are lower order; neither finite coverage record implies the asymptotic has been reached. The binary-to-ternary transition therefore has a literal log-log burden, rather than merely a doubled number of lanes.

## Exact numerical controls
Mark every product of two allowed nonunit values <=N and classify survivors by finite smooth part and outside-prime count. This does not rely on the source's lane list. The archive's 23,925 ternary atoms below 200,000 are reproduced. At 10^6 the binary bank has 91,748 atoms, ternary 107,329. Among the latter only 30,424 currently lie in the leading two-outside-slot templates; the asymptotic is slow.
```js
function scan(b,F,N){let bad=new Set(F),ok=n=>n%b===1&&!bad.has(n),red=new Uint8Array(N+1),sp=Array.from({length:N+1},(_,i)=>i);for(let p=2;p*p<=N;p++)if(sp[p]===p)for(let n=p*p;n<=N;n+=p)if(sp[n]===n)sp[n]=p;for(let a=b+1;a*a<=N;a+=b)if(ok(a))for(let y=a;a*y<=N;y+=b)if(ok(y))red[a*y]=1;let S=new Set;for(let n of F)while(n>1){let p=sp[n];S.add(p);n/=p}let count=0,group={};for(let n=b+1;n<=N;n+=b){if(!ok(n)||red[n])continue;count++;let t=n,s=1,m=0;while(t>1){let p=sp[t];if(S.has(p))s*=p;else m++;t/=p}group[s+';'+m]=(group[s+';'+m]||0)+1}return {b,N,count,group}}

console.log([scan(2,[7,21],200000),scan(3,[10,31],200000),scan(2,[7,21],1000000),scan(3,[10,31],1000000)])
```
```json
[
  {
    "b": 2,
    "N": 200000,
    "count": 21090,
    "group": {
      "3;0": 1,
      "1;1": 17981,
      "7;1": 3105,
      "49;0": 1,
      "63;0": 1,
      "343;0": 1
    }
  },
  {
    "b": 3,
    "N": 200000,
    "count": 23925,
    "group": {
      "4;0": 1,
      "1;1": 8987,
      "2;1": 4805,
      "25;0": 1,
      "40;0": 1,
      "5;1": 2111,
      "10;1": 1123,
      "1;2": 5964,
      "124;0": 1,
      "31;1": 412,
      "250;0": 1,
      "310;0": 1,
      "62;1": 232,
      "775;0": 1,
      "961;0": 1,
      "155;1": 106,
      "31;2": 175,
      "9610;0": 1,
      "29791;0": 1
    }
  },
  {
    "b": 2,
    "N": 1000000,
    "count": 91748,
    "group": {
      "3;0": 1,
      "1;1": 78495,
      "7;1": 13249,
      "49;0": 1,
      "63;0": 1,
      "343;0": 1
    }
  },
  {
    "b": 3,
    "N": 1000000,
    "count": 107329,
    "group": {
      "4;0": 1,
      "1;1": 39230,
      "2;1": 20802,
      "25;0": 1,
      "40;0": 1,
      "5;1": 8993,
      "10;1": 4783,
      "1;2": 29470,
      "124;0": 1,
      "31;1": 1718,
      "250;0": 1,
      "310;0": 1,
      "62;1": 947,
      "775;0": 1,
      "961;0": 1,
      "155;1": 422,
      "31;2": 954,
      "9610;0": 1,
      "29791;0": 1
    }
  }
]
```

Three archive lenses: [THM-4950 ternary lane decomposition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4950-ternary-chan-pak-lane-reduction-and-order-ten-census.md); [split/ramified/inert classes](https://github.com/eliottcassidy2000/math/commit/a257763a97eea094c81680e039379ffbc7a950a1) separates the prime residues before multiplication; [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) is the analogous need to preserve the named obstruction. Compare [the exact CRT unit-representation budget for cyclic clocks](https://github.com/eliottcassidy2000/each-problem/commit/950af1d3ed99caf9afbe4dfce2d5e3a1f02a3057): the Davenport constant likewise prices a genuine residue-group relational constraint, not the magnitude alone. The full binary and ternary coverage conjectures remain open.

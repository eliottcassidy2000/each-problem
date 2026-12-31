# S90at transfer 703: the exact Witt–necklace split

Source: [original S90at script and output](https://github.com/eliottcassidy2000/math/commit/56030c366ed557b628ca44438ad618a329b04992). Read both diff files. The output explicitly falsifies its final claim that the necklace polynomial gives the Witt coordinate of [2], already at n=2 (ghost 6 rather than 4). The surviving identity is that the ghost of [2]-[1] is 2^n-1. The following separates both registers, proves positivity and determines every equality index. This does not imply a Hamilton or Chan–Pak gap.

## Exact decomposition
Let a_n be the big Witt coordinates of (1-t)/(1-2t), i.e.
(1-t)/(1-2t) = product_{d>=1}(1-a_d t^d)^(-1).
Each a_n is integral by recursively canceling previous factors and reading the next coefficient in Z[[t]]. Logarithmic derivative gives
n a_n = 2^n-1 - sum_{d|n,d<n} d a_d^(n/d).
Let b_n count primitive binary necklaces except the all-zero singleton. Then b_1=1, b_n=M(n,2) for n>1, where M(n,q) counts primitive q-ary necklaces. The linear divisor identity is sum_{d|n} d b_d=2^n-1.
The exact change of coordinates is
**b_n = sum_{d|n} M(n/d,a_d).**
Indeed, the ghost identity counts closed words in a disjoint union of full shifts on a_d letters with a d-step clock, including d starting phases. Alternatively substitute q^r=sum_{e|r} e M(e,q) into the ghost formula and use uniqueness of the divisor inversion. This is equality of numbers of exact periodic orbits, not a conjugacy of the entire shifts.

## Positivity and exact equality indices
a_1=a_2=1,a_3=2,a_4=3,a_5=6,a_6=8,a_7=18. Inductively 0<a_d<=2^d/d. For n>=8 the proper divisor contributions other than d=1 are bounded by 2^n sum_{e|n,2<=e<=n/2}(n/e)^(1-e). The e=2 term is at most 2/n, and the sum e>=3 is bounded by sum_{e>=3}2^(1-e)=1/2 since n/e>=2. Thus n a_n >= 2^n(1/2-2/n)-2 >= 2n for n>=8. The upper bound follows from positivity. This induction proves a_n>=2 for all n>=3. Now M(r,q)>0 for r>=2 and q>=2 (one marked letter among r positions), and M(r,1)=0 for r>1. Hence a_n=b_n iff n=1, n is prime, or n=4: these and only these n have no proper divisor d>=3. All other composites have a strict positive necklace excess. At n=6 the registers first split (8 versus 9). At n=2 the archived Teichmuller claim fails independently: [2] has a_1=2 and a_n=0 for n>1.

## Quantitative gap
Uniformly a_n=(2^n/n)(1+O(1/n)). To see this, bound the normalized proper-divisor sum above: e=2 gives O(1/n), e=3,4 give O(1/n^2), 5<=e<=sqrt(n) give a geometric sum of (sqrt(n))^(1-e)=O(n^-2), and e>sqrt(n) give O(2^-sqrt(n)). The d=1 contribution is exponentially small. In fact if p is a FIXED least prime divisor of n, as n->infinity in that set,
a_n=(2^n/n)(1-(p/n)^(p-1)+O_p(n^-p)).
The e=p contribution uses the uniform result at n/p; e=p+1,...,2p+1 are individually O_p(n^-p), e>=2p+2 through sqrt(n) are a geometric tail O_p(n^-p), the remaining e>sqrt(n) exponentially small. Also b_n=(2^n/n)(1+O(n 2^-n/2)) by ordinary Mobius inversion. Consequently b_n-a_n ~ p^(p-1) 2^n/n^p for fixed p. For even n the deficit is ~2^(n+1)/n^2, while for least prime 3 it is ~9*2^n/n^3. This is the arithmetic address of the first proper-divisor correction, not a new Mersenne criterion.

## k-nacci comparison
The finite transfer determinant is 1-t-...-t^k=(1-2t+t^(k+1))/(1-t). Its inverse agrees with the Mersenne series through degree k and differs at degree k+1 by -1. Triangular extraction of Witt factors therefore agrees through k, then the first Witt coordinate becomes a_(k+1)-1. Exact primitive-cycle counts have the same first -1. Source [S90ar](https://github.com/eliottcassidy2000/math/commit/ff85b0118db41f7b29de70404f95acbff03e8ce6) explains the physical missing cyclic word (one 1 followed by k zeros). Source [S90as](https://github.com/eliottcassidy2000/math/commit/f58c391c92f36e34bed91b6beb8af8756fea6840) supplies the analogous integral coordinate versus ghost distinction, and [S90aq](https://github.com/eliottcassidy2000/math/commit/1efff7e7572b90573a3471f19840f9c61a608f5a) isolates the spectral Mersenne correction. Shannon's [nearest-pole separation](https://github.com/eliottcassidy2000/each-problem/commit/9555869de6e4365d965a3b987d1bb9edd97487f7) is a different obstruction: the scalar Eulerian evaluation cannot be a Hamilton count at large orders. None of these translates the entire orbit grammar to tournament paths.

## Exact replay (BigInt, 256 levels)
```js
const divs=n=>Array.from({length:n},(_,i)=>i+1).filter(d=>n%d===0);
function M(n,q) {
  const a=[0n];
  for(const d of divs(n)) {
    let s=q**BigInt(d);
    for(const e of divs(d)) if(e<d) s-=BigInt(e)*a[e];
    if(s%BigInt(d)) throw Error("noninteger");
    a[d]=s/BigInt(d);
  }
  return a[n];
}
let a=[0n],b=[0n];
for(let n=1;n<=256;n++) {
  let s=(1n<<BigInt(n))-1n,t=s;
  for(const d of divs(n)) if(d<n) {
    s-=BigInt(d)*a[d]**BigInt(n/d);
    t-=BigInt(d)*b[d];
  }
  if(s%BigInt(n)||t%BigInt(n)) throw Error(n);
  a[n]=s/BigInt(n); b[n]=t/BigInt(n);
  let h=0n;
  for(const d of divs(n)) h+=M(n/d,a[d]);
  if(h!==b[n]||a[n]<(n<=2?1n:2n)) throw Error(n);
  if((a[n]===b[n])!==(n===1||n===4||divs(n).length===2)) throw Error(n);
}
```
a_1..16=1, 1, 2, 3, 6, 8, 18, 27, 54, 84, 186, 296, 630, 1008, 2106, 3711
b_1..16=1, 1, 2, 3, 6, 9, 18, 30, 56, 99, 186, 335, 630, 1161, 2182, 4080
256 exact levels passed. The proof covers all indices.

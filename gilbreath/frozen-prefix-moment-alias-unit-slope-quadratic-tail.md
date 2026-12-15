# Frozen-prefix moment aliases with maximum gap 2n+O(1)

Fix any genuine consecutive prime prefix through a prime at least 3, any finite wheel of odd primes, and any prescribed positive gap modulus M. For each moment cutoff **1≤m≤14**, there are two synthetic extensions to every sufficiently large dyadic depth n that preserve the whole prime prefix, pass the wheel at every new label, and agree pointwise modulo M and on indexed gap moments of degrees below m. Their apices are 1 and an odd integer greater than 1. Their maximum original gap is **2n plus a constant independent of n**.

The [arbitrary-prefix splice](https://github.com/eliottcassidy2000/each-problem/blob/e7d1b38f8c8e197b9b2ebab1b7318bbc47e22d08/gilbreath/moment-alias-preserves-arbitrary-consecutive-prime-prefix.md) used the large edit multiplier also as the slope of its arithmetic gap ramp. Here the slope is just 2 and the large multiplier occurs only in the finitely supported edit. The two reductions below are uniform; the range through m=14 is a finite symbolic verification of their remaining suffix condition, not a claim for all m.

## A wheel-clean quadratic with gap slope two

Let W be the product of the wheel primes. Choose an odd a≥5 divisible by W. At each odd p in the wheel, choose r so that −r is a quadratic nonsquare and r≠−3 mod p. There is such a class: at p=3 the excluded class −3 is zero, and at p≥5 at least two nonsquare choices for −r are available. CRT gives arbitrarily large odd r. Append r−(a−3), then r, then the labels
```
r+j(j+a),    j=1,2,…
```
Both bridge labels are wheel units, since the preceding label is r+3 mod every wheel prime. Every quadratic-tail label is a unit by its discriminant a²−4r. They are odd because a is odd. The gap immediately before r is a−3, and the next gaps are a+1,a+3,… . Thus in the second absolute-difference row the rightmost nonzero cell at the bridge is |4−2|=2, and everything to its right is zero. The [right-side cooling argument](https://github.com/eliottcassidy2000/each-problem/blob/e7d1b38f8c8e197b9b2ebab1b7318bbc47e22d08/gilbreath/moment-alias-preserves-arbitrary-consecutive-prime-prefix.md#arbitrary-consecutive-prime-prefix-in-the-synthetic-moment-alias-construction) then bounds the finite strip by 2 after a fixed time. The first column is always odd, so the unedited apex is exactly 1.

## Certify a late edit independently of the scale

Let e be an arbitrarily large positive multiple of 2MW, to be fixed once. Use the edit polynomial e z^(n−2m)(z²−1)^m, supported on late gaps only. This matches the stated moments and gap congruences; the modified labels pass the same wheel. Fixed support and size give positivity for large n and the maximum-gap bound. Other strides can be certified by replacing z² with z^s.

To probe the tail independently of the prefix, extrapolate the arithmetic gaps to the left. Their second absolute-difference row has only a right suffix of width 2m+1 after editing. While the left zero strip remains, one row acts on that fixed suffix by prepending zero and taking absolute differences. Every entry can be represented as be+c for integers b,c. For all e above the largest |c| encountered in a finite itinerary, take absolute values by lexicographic sign in (b,c). When this pair vector repeats, the itinerary is a certificate for **all larger e**, not just a floating-point extrapolation. In the tested cases the cycle length is a power of two, so at sufficiently large dyadic n the phase at which the zero strip ends is fixed. Finish by shrinking the suffix to one cell. The symbolic replay below gives probe apex e−K_m for every 1≤m≤14.

To return to the genuine prefix, let L be the number of gaps up to r and splice at row n−(L+2m+1). At that row the edit has not touched the first L columns, which have cooled to values at most 2; the right-hand entries agree exactly with the extrapolated probe. Thus the apex error is at most 2·2^(L+2m+1) by the two-parent Lipschitz bound. Choose e above that fixed error, K_m and the symbolic sign threshold, with margin greater than one. This gives a true modified apex greater than 1; its odd parity is unchanged because its first gap is odd and all the others even. No choice grows with n.

**Optional all-prime omission beyond the genuine prefix.** Enlarge the designated wheel by all odd primes ≤2(2m+1)+1 before choosing a,r,e. The quadratic tail omits at least (p−1)/2 classes at a prime outside the wheel. The earlier of the two synthetic anchors is one extra label, and the edit changes at most 2m cumulative labels. Hence the union of both synthetic suffixes still omits a common class at each prime outside the wheel; inside it they omit zero, and mod 2 both are odd. The genuine prefix is not included in this suffix-only admissibility statement. Unlike a constant-gap progression, the slope-two suffix can retain this all-prime omission. It still is not a proof about consecutive primes, a Cramér gap estimate, or prime realizability.

## Symbolic certification and concrete replay

```js
function tail(m,stride,sign){
 const C=(m,j)=>{let w=1;for(let i=1;i<=j;i++)w=w*(m-i+1)/i;return w};
 let max=0;const abs=([a,b])=>{max=Math.max(max,Math.abs(b));return a<0||!a&&b<0?[-a,-b]:[a,b]};
 const diff=a=>a.slice(1).map(([x,y],i)=>abs([x-a[i][0],y-a[i][1]]));
 let v=Array.from({length:m*stride+3},(_,i)=>[0,2*i]);
 for(let j=0;j<=m;j++)v[2+j*stride][0]=sign*((m-j)%2?-1:1)*C(m,j);
 v=diff(diff(v));const A=new Map(),rows=[];
 for(let t=0;t<20000;t++){
  const k=JSON.stringify(v);
  if(A.has(k)){const j=A.get(k),d=t-j;
  if((d&(d-1))!==0)throw Error("period");
  const at=j+((-(m*stride+2)-j)%d+d)%d;let w=rows[at].map(x=>x.slice());while(w.length>1)w=diff(w);
  return [m,stride,sign,j,d,max,w[0]];
  }
  A.set(k,t);rows.push(v);v=diff([[0,0],...v]);
 }
 return [m,stride,sign,"no"];
}
const cert=Array.from({length:14},(_,i)=>tail(i+1,2,1));
if(cert.some(x=>x.length!==7||x[6][0]!==1))throw Error(JSON.stringify(cert));
if(String(cert.map(x=>x[6][1]))!=="-12,-16,-12,-16,-52,-48,-108,-216,-988,-64,-33348,-328,-7724,-2968")throw Error("suffix");
```

A smaller stride-one example for m=2 preserves the actual prefix through 13, appends 31 and 37, and uses a=9, e=2310, wheel {3,5,7,11} and gap modulus 210. Here a is not divisible by W, but direct discriminant tests give nonzero nonsquares at all four wheel primes; 31 and 37 are units. The tail arithmetic gaps rise by only two. The exact apices are 1 and 2299 at each of the three tested depths; at depth 4096 the maximum edited gap is 10,498.

```js
const diffN=a=>a.slice(1).map((x,i)=>Math.abs(x-a[i]));
function exactFixture(n,E){
 const p=[2,3,5,7,11,13,31,37], W=[3,5,7,11], L=p.length-1,a=p.slice(1).map((x,i)=>x-p[i]),m=2,nu=m;
 const make=bad=>{const g=Array.from({length:n+1},(_,i)=>i<L?a[i]:10+2*(i-L));
 if(bad)for(let j=0;j<=2;j++)g[n-2+j]+=E*[1,-2,1][j];
 let r=2;
 for(let i=0;i<g.length;i++){if(g[i]<=0)throw Error("positivity");r+=g[i];if(i>=L-2&&W.some(p=>r%p===0))throw Error("wheel");}
 let left=diffN(diffN(g.slice(0,L+2))),right=diffN(diffN(g.slice(-nu-3))),rlen=n-1;
 while(rlen>left.length+right.length){left=diffN([...left,0]);right=diffN([0,...right]);rlen--;}
 let z=left.concat(right);while(z.length>1)z=diffN(z);return [z[0],g.reduce((a,b)=>Math.max(a,b),0)];};
 return [make(false),make(true)];
}
const vals=[4096,8192,16384].map(n=>exactFixture(n,2310));
if(String(vals)!=="1,8188,2299,10498,1,16380,2299,18690,1,32764,2299,35074")throw Error("fixture");
```

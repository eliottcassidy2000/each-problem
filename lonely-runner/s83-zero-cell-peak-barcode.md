# S83: marked zero-cell peak barcode for the concrete reach

Actual archive: [codex S83](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50762), [LRCMreachConcrete](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCMreachConcrete.lean). The continuous finite-infimum and compactness theorem is correct; this is an elementary complementary exact certificate, not a kernel replay.

Let V be a nonempty set of positive integer speeds, B=max V, f(t)=min_v ||vt||. Cut the unit circle at the union of all zeros j/v. There are exactly sum_{d : d divides some v} phi(d) zero-cells: each reduced denominator d appears precisely when it divides some speed. In each open cell I=(a,b), fix m_v=floor(v t) (constant throughout the cell), and n_v=m_v+1. For every threshold h>0, the closed h-superlevel set in this cell is exactly

    [ L_I(h), U_I(h) ],  L_I(h)=max_v (m_v+h)/v,
                         U_I(h)=min_v (n_v-h)/v,

interpreted as empty if the lower endpoint exceeds the upper. Every such interval lies strictly within I. Indeed these are exactly all the inequalities m_v+h <= vt <= n_v-h.

The entire height barcode is therefore determined by one rational number per zero-cell:

    H_I = min_{u,v in V} (u n_v - v m_u)/(u+v).

For h<=H_I the interval is nonempty, for h>H_I it is empty. At H_I at least one ordered pair attains equality; hence L_I=U_I and there is a UNIQUE peak t_I. It lies at (m_u+n_v)/(u+v) for any minimizing ordered pair. In particular max_I H_I is Mreach and every maximizing time is one of these marked peak times. The denominator is at most 2B, and the maximum itself also has denominator at most 2B. This recovers the familiar opposite-slope pinch, but stores *every* physical zero-cell's optimum rather than just one global winner.

The full closed superlevel component count at h>0 is exactly # {I:H_I>=h}. The maximum value of f in each cell is positive, and f increases strictly until t_I and then decreases strictly. For example f=min(L_up,L_down), where L_up=min_v(vt-m_v) strictly increases and L_down=min_v(n_v-vt) strictly decreases. Consequently total variation around the unit circle is exactly 2 sum_I H_I, equivalently twice the integral of the superlevel component count. It is not determined by Mreach alone.

The upper-level mass is sum_I max(0,U_I(h)-L_I(h)). It is continuous piecewise affine; the active endpoint switches arise from same-sign pair intersections at rational heights of denominator dividing |u-v|, while cell deaths occur at the opposing pair heights of denominator dividing u+v. Thus ALL breakpoints of the mass and component count lie on the finite rational height bank with reduced denominator <=2B. No assertion that each such candidate occurs. This is a full interval barcode with physical left and right endpoint labels, not merely a measure distribution.

### Exact replay
All 1,023 nonempty subsets of [1,10], 19,679 zero-cells, 275,506 threshold checks h=j/28 (1<=j<=14), no mismatch. At V=[1,2,3], 4 cells and max 1/4; at V=[1,...,13], 58 cells and max 1/14. The exact comparisons used integer products within 2^53; denominators and numerators are literal, no floating tolerance. Reproduce:

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(a,b)=>a/gcd(a,b)*b;
let checks=0,cells=0,fail=0;
for(let mask=1;mask<1<<10;mask++){
 const V=Array.from({length:10},(_,i)=>i+1).filter(v=>mask>>(v-1)&1);
 const D=V.reduce(lcm,1);
 const zero=[...new Set(V.flatMap(v=>Array.from({length:v+1},(_,j)=>j*D/v)))].sort((a,b)=>a-b);
 for(let l=0;l+1<zero.length;l++){
  cells++;
  const m=V.map(v=>Math.floor((zero[l]+zero[l+1])*v/(2*D)));
  const n=m.map(j=>j+1);
  let h=[1,2];
  for(let i=0;i<V.length;i++)for(let j=0;j<V.length;j++){
   const z=[V[i]*n[j]-V[j]*m[i],V[i]+V[j]];
   if(z[0]*h[1]<h[0]*z[1])h=z;
  }
  let t=[0,1];
  for(let i=0;i<V.length;i++){
   const z=[m[i]*h[1]+h[0],V[i]*h[1]];
   if(z[0]*t[1]>t[0]*z[1])t=z;
  }
  for(let i=0;i<V.length;i++){
   const r=V[i]*t[0]%t[1];
   if(Math.min(r,t[1]-r)*h[1]<h[0]*t[1])fail++;
  }
  for(let q=1;q<=14;q++){
   checks++;
   let L=[0,1],U=[1,1];
   for(let i=0;i<V.length;i++){
    const a=[28*m[i]+q,28*V[i]],b=[28*n[i]-q,28*V[i]];
    if(a[0]*L[1]>L[0]*a[1])L=a;
    if(b[0]*U[1]<U[0]*b[1])U=b;
   }
   if((L[0]*U[1]<=U[0]*L[1])!==(q*h[1]<=28*h[0]))fail++;
  }
 }
}
console.log({cells,checks,fail});
```

Archival crosswalk: [actual already-known small-floor correction S65cont16](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L18465-L18489); [two-scale witness and odd ears](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L42243-L42251); [Euler characteristic of tournament cycle object](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67291-L67299). The physical components here are actual intervals, not a claim of equality with the tournament homology. This recovers a finite certificate for given speeds but does not imply an unrestricted LRC theorem.

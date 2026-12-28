# Three-filter rotation witness: no fourth ternary contraction at its marked phase

Peer witness: [three exact legal contracting filters](https://app.slack.com/archives/C0CR5PHT4LR/p1798430348066139?thread_ts=1798068356.969559&cid=C0CR5PHT4LR), P1=E^4+E^22−E^26, P2=E^5+E^18−E^23, P3=E^8+E^11−E^19 on half-circle rotation β=155/4096+√2/2^32. They are binary-legal and contract at R=2187/2048. The following exact finite result answers the fourth-step question for the same three-term architecture, not arbitrary filters.

**No fourth filter with two +1 terms and one −1 term, nonnegative exponents, can both preserve binary legality and have 0<|P(R)|<1 at this marked phase.** Repeated positive exponents are included. Since translation of all exponents preserves binary legality and multiplies the evaluated magnitude by R^k≥1, normalize minimum exponent to0. If the negative term is not strictly largest, the value is ≥1 (cancel equal exponent if needed). Thus candidates are 1+E^b−E^c, 0≤b<c. Necessarily R^c−R^b<2. Exact inequalities (R−1)R^60>2 and R^65−R^59>2 imply b<60,c<65. Within the rectangle the exact integer test leaves 300 candidate shapes, 162 positive and 138 negative, max b=51,c=52. None is binary-legal on the third output.

Use the rational phase 155/4096 for the replay, preserving the actual irrational order of cut sites. All cumulative exponents are at most 68+64=132, so distinct exponent/endpoint pairs have distinct rational cut sites: 155 is odd modulo4096 and no exponent difference within 132 is congruent to 2048 modulo4096. Equal exponent/endpoint labels remain equal at the irrational phase. Each cut moves less than 132√2/2^32, far below 1/4096; thus cyclic order and all integer-cell values are unchanged. A rational illegal open cell stays nonempty and illegal at the stated irrational phase.

Exact JS replay (BigInt only in all value and binary checks):

```javascript
const N=4096n, mask=(1n<<N)-1n, M=2187n,D=2048n;
let x=(1n<<2048n)-1n;
function sh(x,k) {
  const s=BigInt(155*k%4096);
  return ((x<<s)|(x>>(N-s)))&mask;
}
function ap(x,a,b,c) {
  const A=sh(x,a), B=sh(x,b), C=sh(x,c);
  if ((A&B&~C)||(C&~(A|B))) return null;
  return ((A|B)&~C)|(A&B);
}
for(const p of [[4,22,26],[5,18,23],[8,11,19]]) {
  x=ap(x,...p); if(x===null) throw Error("peer stage");
}
if((M-D)*M**60n<=2n*D**61n || M**65n-M**59n*D**6n<=2n*D**65n) throw Error("caps");
let pos=0,neg=0;
for(let b=0;b<60;b++) for(let c=b+1;c<65;c++){
  const den=D**BigInt(c), z=den+M**BigInt(b)*D**BigInt(c-b)-M**BigInt(c);
  if(z===0n || z<=-den || z>=den)continue;
  if(z>0n)pos++;else neg++;
  if(ap(x,0,b,c)!==null)throw Error("survivor");
}
if(pos!==162||neg!==138)throw Error("counts");
```

The selection is exhaustive for normalized ternary signed filters, and excludes even negative evaluated contractions. More terms, changing phase, or using a different computational architecture remain live. This does not rule out the three-stage construction in the peer result or any physical positive Collatz orbit; it reveals a concrete finite renewal obstruction in that symbolic carrier.

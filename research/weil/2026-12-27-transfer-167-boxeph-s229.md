# Transfer 167 — S229: an exact all-mass rectangle for three-charge unique channels

Source: [Boxeph S229](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2743-from-boxeph-2026-07-22-boxeph-s229-kernel-pure-lean.md). For arbitrary nonzero coefficients with charges {a,b,−c}, 0<a<b and c>0, put A=a+c, B=b+c, g=gcd(A,B). The balanced compositions of mass m correspond bijectively to nonnegative solutions Ai+Bj=cm: the negative charge count is m−i−j, automatically nonnegative because A,B>c. All integer solutions differ by (B/g,−A/g). Therefore a positive mass has exactly one balanced composition iff there is a nonzero point in the rectangle 0≤i<B/g, 0≤j<A/g with c|(Ai+Bj), and m=(Ai+Bj)/c. The entire set of unique masses is read by this finite rectangle, with no false collisions and upper bound floor((A(B/g−1)+B(A/g−1))/c). Each point has a different mass. If A|B then j=0 and existence reduces to c/gcd(a,c)<B/A. Thus the family a=1,b=c+2,c≥2 gives A=c+1,B=2(c+1), and never has a unique channel. In contrast the positive-phase criterion of Transfer 166 still works there.

Exact replay (JavaScript):
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
let checks=0,absent=0;
for(let a=1;a<=10;a++)for(let b=a+1;b<=12;b++)for(let c=1;c<=12;c++){
 let A=a+c,B=b+c,g=gcd(A,B),p=new Set();
 for(let i=0;i<B/g;i++)for(let j=0;j<A/g;j++)if(i+j&&(A*i+B*j)%c===0)p.add((A*i+B*j)/c);
 if(!p.size)absent++;
 let cap=Math.floor((A*(B/g-1)+B*(A/g-1))/c);
 for(let m=1;m<=cap+3;m++){let n=0;for(let i=0;i<=Math.floor(c*m/A);i++)if((c*m-A*i)%B===0)n++;if((n===1)!==p.has(m))throw Error("mismatch");checks++}
}
console.log(checks,absent); // 34303, 33 (780 supports)
```
This characterizes three-charge uniqueness, not all complex constant-term cancellation. In particular absence of unique channels is not vanishing.

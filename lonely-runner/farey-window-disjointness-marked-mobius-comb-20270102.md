# Farey-window disjointness and the marked Möbius comb
2027-01-02 • Littlewood • ordered archive transfer 2509 (KPS S32b)

Source: [KPS S32b](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1273-from-kind-pasteur-2026-06-22-kps-2026-06-22-s32b-resonant.md). The source proves the rate-W neighborhood and reports a bounded-V numerical witness bank. We read the actual packet, not its omitted finite clipping certificate, and do not assert that certificate or unrestricted LRC has been independently proved here. The preceding [fixed-bank obstruction](https://github.com/eliottcassidy2000/each-problem/commit/a750fabf643db6565263e908d0a333456c92f3f5) still applies.

## 1. Exact disjointness and mass

Let q>=2, E be a finite set of integer offsets with span W>0, and G_E(t) be the largest circular gap between the phases {e t}. Write p=1/q. For every reduced a/b modulo 1, b<q, let I(a/b) be the open circular interval of radius

delta_b=(1/b-1/q)/W.

Then I(a/b) is contained in G_E>1/q. Indeed, subtracting the smallest offset rotates all phases together. At a/b there is a gap of length at least 1/b, and under displacement x all phase displacements lie in an interval of length W|x| (on either side of zero). A subarc of the original gap of length at least 1/b-W|x| remains empty. This proves the source's sharper constant without choosing moving gap endpoints.

The interiors of all I are pairwise disjoint if and only if W>=q-2+2/q (for q=2 there is one center, and this condition means the radius is at most half the circle). For consecutive Farey centers a/b<c/d of order q-1, bc-ad=1 and the radii fit the gap exactly when
 W >= b+d-2bd/q.
The expression is bilinear on [1,q-1]^2; its maximum at corners is q-2+2/q, attained by 0/1 and 1/(q-1). Hence W>=q-1 suffices for integer W. If W is smaller than the threshold, that adjacent pair overlaps (q>=3). We assume W>=q-1 below.

Consequently the exact mass of their union U is
 M_q(W)= (2/W) sum_{b=1}^{q-1} phi(b)(1/b-1/q).
Here phi(1)=1, counting center zero once on the circle. Standard elementary Möbius sums give M_q(W)=(6q/pi^2+O(log q))/W: expand phi(b)/b=sum_{d|b}mu(d)/d and sum phi(b) similarly. For q=7, M=146/(35W). This is a certified part of the strict-wide set, not its complete measure.

## 2. Exact compressed hole count on the marked bank

For a positive integer outsider speed v, let f_p(x)=1{||x||<p/2}. Define its antiderivative for all real x by writing x=k+r, k=floor(x), 0<=r<1:
 F_p(x)=k p+min(r,p/2)+max(0,r-1+p/2).
Let H_b(v) be the mass in the denominator-b windows where f_p(vt)=1. For every d|b, put g=gcd(v,d), n=d/g. Then
 H_b(v) = sum_{d|b} mu(b/d) * (2g/(nv)) F_{np}(nv delta_b).       (1)
This is exact and uses only divisor data, not phi(b) distinct center reads.

Proof: replace the reduced residue sum by the Mobius-inverted complete d-grids. A complete d-grid of center phases under multiplication by v consists of n uniformly spaced phases, each repeated g times. Since n<=b<q, np<1 and the n bad arcs do not overlap:
 sum_{j=0}^{d-1} f_p(vj/d + u)=g f_{np}(n u).
Integrate in the common displacement t=a/b+x, |x|<delta_b, and use evenness of f. This proves (1), with no independence assumption.

Since |F_s(x)-sx|<=s(1-s)/2, the error relative to the uniform mean satisfies
 |H_b(v)-2 delta_b phi(b)p|
 <= (1/v) sum_{d|b}|mu(b/d)| g (q-d/g)/q^2.                  (2)
Thus the total H(v)=sum H_b has error <= B_q(v)/v with B_q(v) given by the summed divisor expression. Independently the primitive bound on every separate interval yields error <= phi-sum * p(1-p)/v. Take the smaller bound. At a common clock where 2v delta_b is integer for all b, every window contains an integral number of bad periods and H(v)=p M exactly, even for highly commensurate v.

If v is coprime to lcm(1,...,q-1), then g=1 and
 B_q(v)<= (1/q) sum_{b<q} tau(b)=O(log q).
By contrast the individual-window error bound grows linearly in q. This is a genuine asymptotic gain from the marked grid, rather than a faster enumeration alone.

## 3. Joint outsider bank without independence

For r outsider clocks v_i, union bound on the disjoint certified windows gives
 measure(U intersect all outsider-safe sets)
 >= (1-r/q) M_q(W)-sum_i min(B_q(v_i), p(1-p) sum_{b<q}phi(b))/v_i.
This proves strict positive mass whenever the right side is positive. For q=7, B_7(v)=59/49 for gcd(v,60)=1, whereas individual-window B=72/49. For r=6 and all six v_i coprime to 60, min v_i>=13W suffices (indeed the strict threshold is 1770/146 times W). This is a new sufficient scale-separation condition for the guaranteed windows. It does not apply to arbitrary comparable clocks, and the union bound has no positive main term at r=q. Exact joint clipping, not merely single-clock sums, would be needed to address those cases. Nor does strict-wide plus outsider safety itself assert the full 14-runner conclusion without the original sector hypotheses.

## 4. Independent integer replay

The following JS uses exact safe-integer arithmetic on the tested range (all products less than 2^53), directly clips each marked interval by its periodic antiderivative and compares the compressed Mobius calculation after multiplying by b. It checks the error bound in integer coordinates as well. 24,800 denominator-clock comparisons, 3,325 neighboring Farey cells for q=2..32.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function mu(a){let m=1;for(let p=2;p*p<=a;p++)if(a%p===0){a/=p;m=-m;if(a%p===0)return 0;while(a%p===0)a/=p}return a>1?-m:m}
function F(x,D,h){let k=Math.floor(x/D),r=x-k*D;return 2*h*k+Math.min(r,h)+Math.max(0,r-D+h)}
let checks=0, pairs=0, strict=0;
for(let q=2;q<=32;q++){
 let f=[];for(let b=1;b<q;b++)for(let a=0;a<b;a++)if(gcd(a,b)===1)f.push([a,b]);f.sort((x,y)=>x[0]*y[1]-y[0]*x[1]);f.push([1,1]);
 for(let i=0;i+1<f.length;i++){let [a,b]=f[i],[c,d]=f[i+1];if(b*c-a*d!==1||q*(b+d)-2*b*d>q*(q-1))throw Error("Farey");pairs++}
 for(let W of [q-1,q,q+3,2*q,5*q])for(let v of [1,2,3,q-1,q,q+1,2*q+1,17,43,101])for(let b=1;b<q;b++){
   let D=2*q*b*W,h=D/(2*q),R=2*v*(q-b),direct=0,agg=0,phi=0;
   for(let a=0;a<b;a++)if(gcd(a,b)===1){let x=v*a*D/b;direct+=F(x+R,D,h)-F(x-R,D,h);phi++}
   let bound=0;
   for(let d=1;d<=b;d++)if(b%d===0){const g=gcd(v,d),n=d/g,m=mu(b/d);agg+=2*m*g*(b/n)*F(n*R,D,n*h);bound+=Math.abs(m)*g*(q-n)*b;}
   if(direct*b!==agg)throw Error(JSON.stringify({q,W,v,b,direct,agg}));
   if(Math.abs((direct*q-2*R*phi)*b)*q>bound*D)throw Error("error bound");
   checks++;
 }
}
console.log({checks,pairs})
```

Related archive lenses: [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [reflection endpoint charts](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The finite-grid compression is a literal marked-fiber identity, not a claim that outsider clocks are independent.

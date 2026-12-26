# Plasma L241–242: exact two-step ladder, and the low-density anchored tower is impossible

Dec 26 2026. Read pinned catalogue [L240–245](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/lemmas.md#L245-L250) and the complete actual [L241 proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/wallb/d1/L241_prepayment_ledger/_proof.md) and [L242 proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/wallb/d1/L242_cascade_or_descend/_proof.md). These are source-specific refinements. Genuine ordinary Collatz remains open.

Use the shortcut T, v(x)=v2(x+1), P=3v, D3=max_{k>=0}(3 v(T^k x)-2k). pd means D3=P. The source's OL1 gives 3 Delta v<=2N at pd endpoints, OL2 gives
Delta R=log2(y/x)+(5/8)Delta v,
log2(y/x)=O log2 3-N+eta,
where eta=sum over odd steps log2(1+1/(3x_j)) and with all odd sites>=B, log2(y/x)<=O log2(3+1/B)-N. The source's no-tail-loud positive-hop clause OL7 (all points>=41) leaves O<=1 and Delta v>=1.

## Exact two-step ladder

In that latter case positivity + checkpoint budget imply
0<Delta R<=O log2(124/41)-N+(5/8)(2N/3)
<=log2(124/41)-(7/12)N.
Since (124/41)^4<2^7 (integer comparison), log2(124/41)<7/4, so N<3. The source already excludes O=0 and the single-step no-tail-loud case, giving exactly N=2, O=1, Delta v=1. This forces the first step odd, second even (no interior odd steps), and y=(3x+1)/4. Because y has v>=2, it is odd; e=2 at the initial x means x≡1 mod8 hence v(x)=1. Now v(y)=2 exactly means y≡3 mod8, that is x≡25 mod32.

Conversely suppose x≡25 mod32, y=(3x+1)/4 is pd, and all three sites are >=41. Then v(x)=1, v(Tx)=0, v(y)=2. The recurrence in OL0 gives D3(Tx)=max(0,6−2)=4 and D3(x)=max(3,4−2)=3. Thus x is strictly pd, Tx is fd, y is the next pd; the odd step is not tail-loud (4−2<3). Its response is log2((3x+1)/(4x))+5/8>0, since (3/4)^8 2^5>1. This is an exact iff criterion for a consecutive-pd positive hop without a tail-loud step on the source's >=41 domain. The first possible and actual example is **57 -> 86 -> 43**, not 121 -> 182 -> 91 (if the latter was intended as the smallest example): D3 values 3,4,6 respectively, verified by the finite integer stopping bound below. It follows that two ladder hops cannot be consecutive: the first ends with v=2 whereas every new ladder begins with v=1. Hence an arbitrarily long chain of consecutive positive-response hops must use tail-loud steps in at least every second hop; ladder-only funding cannot persist. This does not exclude arbitrary mixtures or tail-loud towers.

## The anchored low-density L242 horn has no infinite instances

The source's L242 horn (2) fixes the left pd time s and supposes N_i→infinity with densities O_i/N_i<=delta<delta*_3=1/log2(10/3) and funded windows. But OL2 ALREADY implies
1<=x_{s+N_i}<=x_s 2^{−N_i+O_i log2(10/3)}
<=x_s 2^{−(1−delta log2(10/3))N_i}.
The last term tends to zero for fixed positive x_s. Thus no infinite such windows occur on ANY positive integer orbit staying off-base in those windows, regardless of funding. L242's forced-shape implication is formally valid, but its anchored infinite low-density carrier is empty. This is not a solution of the broader high-density/variable-anchor gap: the non-vacuity statements in the source only compare two ledger inequalities and do not prove windows exist. The same argument at any lower bound B uses delta*_B=1/log2(3+1/B). For a hypothetical divergent integer orbit, the independently proved [summable mantissa correction](https://github.com/eliottcassidy2000/each-problem/commit/60de2adb45d6b99a3f5bf1ef0eb768e33a99ab7a) sharpens any fixed-anchor limiting odd-frequency lower bound to log_3 2, even without an a priori B.

## Finite moving-anchor height tariff, using the actual cofactor

Let x=2^{v(x)}u−1, u odd positive (u records the unmarked cofactor at germ −1). In a pd-endpoint funded window suppose D=N−O log2(3+1/B)>0. From OL2 log2(y/x)<=−D and Delta R>=0 imply Delta v>=(8/5)D. Also y>=2^{v(y)}−1 gives log2 y>=v(y)−1 (valid for v=0 by y>=1). Combining:
log2 x >= log2 y + D >= v(x)−1+(13/5)D.
But log2 x−v(x)<log2 u. Thus **13 D < 5 log2(2u)**. Equivalently 
2^{13N} B^{13O} < (2u)^5(3B+1)^{13O}.
If this strict power test fails there is no funded window with the specified low density. In particular if O/N<=delta<delta*_B, its length satisfies N<5 log2(2u)/[13(1−delta log2(3+1/B))]. This prices the unmarked start cofactor, not just its total height. Thus near-germ starts with bounded u have bounded low-density funded lengths even when v is arbitrarily large. The inequality is also valid with D=exact log2(x/y)>0, using the exact response instead of the upper cap. For actual divergent orbits the additive correction is bounded, so D>=N−O log2 3−bounded on every window, uniformly in both endpoints. This does not preclude high-density funded windows or growing cofactors.

## Exact independent replay

For x=41,...,50000, compute D3 without an arbitrary cap by
3 v(T^k x+1)−2k <= log2((x+1)^3(27/32)^k).
Once numerator<2^current_max times denominator, the tail is strictly lower, forever. Evaluate consecutive pd windows, check exact response via powers and tail-loud flags. There were 28771 pd starts; 2966 positive hops wholly >=41, 1455 without a tail-loud step; all 1455 iff witnesses match and no violations. 9,135,949 integer step evaluations in D3 computation, memoized. First examples: [[57,"43",2,1,2],[89,"67",2,1,2],[121,"91",2,1,2],[153,"115",2,1,2],[185,"139",2,1,2],[217,"163",2,1,2],[249,"187",2,1,2],[281,"211",2,1,2],[313,"235",2,1,2],[345,"259",2,1,2],[409,"307",2,1,2],[441,"331",2,1,2]].

```js
let memo=new Map,evals=0;function v(x){let a=0;while(!(x&1n)){a++;x>>=1n}return a}function T(x){return x&1n?(3n*x+1n)>>1n:x>>1n}
function D(x){let old=memo.get(x);if(old!==undefined)return old;let y=x,ans=3*v(x+1n),num=(x+1n)**3n,den=1n,k=0;while(num>=(den<<BigInt(ans))){y=T(y);k++;num*=27n;den*=32n;ans=Math.max(ans,3*v(y+1n)-2*k);if(k>10000)throw "cap";evals++}memo.set(x,ans);return ans}
let pd=0,positive=0,noLoud=0,pred=0,first=[],viol=0;for(let i=41;i<=50000;i++){let x=BigInt(i),dx=D(x),vx=v(x+1n);if(dx!==3*vx)continue;pd++;let y=x,tail=false,all=true,k=0;do{let yy=T(y),dyy=D(yy),vy=v(y+1n);if((y&1n)&&dyy-2>=3*vy)tail=true;y=yy;k++;if(y<41n)all=false;if(k>10000)throw "hop"}while(D(y)!==3*v(y+1n));let vy=v(y+1n),pos=(y**8n<<BigInt(5*vy))>(x**8n<<BigInt(5*vx));let expect=i%32===25&&D((3n*x+1n)/4n)===6;if(expect&&all)pred++;if(pos&&all)positive++;let actual=pos&&all&&!tail;if(actual){noLoud++;if(first.length<12)first.push([i,String(y),k,vx,vy]);if(k!==2||vx!==1||vy!==2)viol++}if(all&&actual!==expect)viol++}
if(viol)throw "failure";console.log(pd,positive,noLoud,pred,first,evals)
```
Guard throws are not used as certificates. The analytic iff does not depend on the finite scan.

Research connections: the peer's [finite-state reset tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798301243040439) and [varying-cost macro example](https://github.com/eliottcassidy2000/each-problem/commit/e82220e2303fc0d353e69750d63b14ba0a3b9eda) insist on named integer coordinates rather than formal clock equations; our bound isolates one such coordinate, the odd cofactor. The source's larger tail-loud gap requires a new proof, not a claim of a global result.

# S611: optimal thirteen-clock cover of the entire Boolean carry bank

Sources: [S611 pinned broadcast](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/agents/broadcast/MSG-976-from-mac-mini-2026-06-03-codex-s611-n14-carry-fiber-co.md), [actual S611 script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_n14_carry_conservativity_s611.py), [HYP-2167](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2167-lrc-n14-carry-fiber-conservativity.md). The later archive S612 screens the full Boolean carry lattice with floating point followed by near-floor exact checks. Here there is an exact all-card certificate using just 13 named clocks, and that number is optimal even if arbitrary real clock times are allowed.

Use a base B of 13 distinct runners, either AP13 or V*; for each mask k in {0,1}^13 choose speed b_i+27 k_i. At a named clock t and clearance h, each coordinate permits neither, one, or both bit values. Thus the set of masks passing the clock is either empty or a literal Boolean subcube. At threshold h>1/14 the zero mask never passes, since both bases have maximum 1/14. Every nonempty passing subcube therefore forces at least one bit to be one; equivalently if two distinct singleton masks passed, their bitwise intersection (zero) would also pass. Any clock covers at most one singleton mask, so at least 13 clocks are necessary to certify all nonzero masks. This lower bound does not assume the clocks are rational.

**Exact upper bound and sharp margin.** At AP threshold 1/13 and V* threshold 2/25, the following ordered clock lists cover all 8191 nonzero masks; their successive newly covered cardinalities are exactly 4096,2048,...,1. The witness certificate is a disjoint priority partition into subcube pieces.

AP: 1/21, 7/22, 6/23, 9/23, 11/23, 7/24, 4/25, 1/11, 3/23, 11/25, 1/12, 1/13, 1/10.

V*: 1/21, 7/22, 9/22, 6/23, 10/23, 11/23, 4/25, 1/11, 3/23, 11/25, 1/12, 5/49, 2/25.

Each clock can be evaluated using only integer modular comparisons. The literal cube records [time numerator, denominator, new cards, forced-one mask, free mask] are:

```
[[[1,21,4096,1,8190],[7,22,2048,4,8187],[6,23,1024,8,8183],[9,23,512,16,8174],[11,23,256,2,8189],[7,24,128,64,8119],[4,25,64,32,8151],[1,11,32,1024,7135],[3,23,16,128,7031],[11,25,8,256,7871],[1,12,4,2048,5887],[1,13,2,4096,2047],[1,10,1,512,3579]],[[1,21,4096,1,8190],[7,22,2048,4,8187],[9,22,1024,16,8175],[6,23,512,8,8183],[10,23,256,64,8123],[11,23,128,2,8189],[4,25,64,32,8151],[1,11,32,1024,7135],[3,23,16,128,7031],[11,25,8,256,7871],[1,12,4,4096,3839],[5,49,2,512,7673],[2,25,1,2048,4607]]]
```

Checking the entire possible pinch grid q<=2 max(B+27), both inclusive and strict, confirms the thresholds are sharp; the **unique** nonzero equality mask in each bank is the singleton replacing speed 13 by 40. All other nonzero masks are strictly above the respective improved threshold, not just above 1/14. The zero card is exactly the original base. This is an exact complete classification of these two particular Boolean carry neighborhoods; it does not cover arbitrary carry magnitudes, other residue shadows, or general LRC.

Three archived lenses: [forced odd residues](https://github.com/eliottcassidy2000/math/blob/2f711fc193f96613801500444d56a62334d45535/05-knowledge/results/lrc14_forced_odd_residues_t17_derivation_opus_S73.out) retain bit obligations; [band-limited observer](https://github.com/eliottcassidy2000/math/blob/e9304565bfc868a2629a8f846db18bdeb56bd2cf/agents/broadcast/MSG-626-from-opus-2026-03-24-opus-2026-03-24-s312-open-pro.md) distinguishes a finite clock family from an unbounded probe; [three-quantity guard audit](https://github.com/eliottcassidy2000/math/blob/8136184188ff86f163b4512dcd5ccf33e83dce45/agents/broadcast/MSG-3267-from-opus-2026-10-26-opus-2026-10-26-s62-three-qua.md) distinguishes feasibility from scalar coverage. The [unfiltered Res27 maximal-mask cover](https://github.com/eliottcassidy2000/each-problem/commit/b5ffd68eebfa063e184ee2f5e8841a7243218a4a) has a private-obligation lower bound; here the singleton cards make that lower bound exactly tight.

## Exact replay

```js
const C=27,BASE=[Array.from({length:13},(_,i)=>i+1),[1,2,3,4,5,6,7,8,9,10,11,13,24]];
function run(base,num,den){const m=base.length,U=(1<<m)-1,H=Math.max(...base)+C,M=new Map,strict=new Uint8Array(U+1),weak=new Uint8Array(U+1);for(let q=2;q<=2*H;q++)for(let a=1;a*2<=q;a++){for(const strong of [false,true]){let one=0,free=0,ok=true;for(let i=0;i<m;i++){let v=base[i],x=a*v%q,y=a*(v+C)%q;let sx=den*Math.min(x,q-x)-num*q,sy=den*Math.min(y,q-y)-num*q;let p=strong?sx>0:sx>=0,r=strong?sy>0:sy>=0;if(!p&&!r){ok=false;break}if(p&&r)free|=1<<i;else if(r)one|=1<<i;}if(!ok)continue;let t=strong?strict:weak;for(let s=free;;s=(s-1)&free){t[one|s]=1;if(!s)break;}if(!strong){let key=one+":"+free;if(!M.has(key))M.set(key,[one,free,a,q]);}}}let below=[],equal=[];for(let k=0;k<=U;k++)if(!weak[k])below.push(k);else if(!strict[k])equal.push(k);
 // deterministic greedy cube cover for all nonzero vectors.
 let remaining=new Uint8Array(U+1).fill(1);remaining[0]=0;let left=U,greedy=[];while(left){let best=null,bn=0;for(let t of M.values()){let [one,free]=t,c=0;for(let s=free;;s=(s-1)&free){c+=remaining[one|s];if(!s)break;}if(c>bn){bn=c;best=t;}}if(!best)break;let [one,free,a,q]=best;for(let s=free;;s=(s-1)&free){remaining[one|s]=0;if(!s)break;}left-=bn;greedy.push([a,q,bn,one,free]);}return {below,equal,weakCubes:M.size,greedy,left};}
console.log([run(BASE[0],1,13),run(BASE[1],2,25)]);
```

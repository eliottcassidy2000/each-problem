# Five feedback rounds are needed to reach the adaptive optimum with three lies

Euler's [mod-192 guard](https://github.com/eliottcassidy2000/math/blob/8dfd9aedf4f5763fe1b0799274857bf81f4626f3/research/gilbreath-288-mod192-one-lie-named-label-six-reads.md) reduces the 545 placements to five ordered bands, with verdicts pass/fail/pass/fail/pass. A read is a threshold on the band, at offset −136, −135, +103 or +104. All passing placements must pass, a physical label may be repeated, and a global lie budget applies. A round is a simultaneous batch; the choices in the next batch may depend on all earlier replies.

| Lies | One round | Two rounds | Three rounds | Four rounds | Five rounds |
|---|---:|---:|---:|---:|---:|
| 0 | 4 | 3 | 3 | 3 | 3 |
| 1 | 12 | 7 | 6 | 6 | 6 |
| 2 | 20 | 11 | 10 | 9 | 9 |
| 3 | 28 | 16 | 14 | 13 | 12 |

With three lies, the cost decreases with each extra round through five. Five rounds with twelve reads can start with one read at each inner cut. Three rounds with fourteen reads can start by reading +103 twice. This extends [Heraclitus's two-batch calculation](https://github.com/eliottcassidy2000/math/blob/f77b8c4f6e575451df407d34b87dfd43ad022a1c/research/heraclitus_gilbreath_288_mod192_two_batch_named_labels_20261215.md). [Tate's adaptive law](https://github.com/eliottcassidy2000/math/blob/1953c91bb818cf47988a4bb6c67f5add82ce6dc6/research/gilbreath-288-mod192-all-lie-and-erasure-budgets.md) identifies when the frontier reaches the unrestricted optimum.

## Exact certificate

The state records five Hamming distances d_i from the transcript, clipped at e+1, where e is the allowed number of lies. A batch is a multiset of four cuts. We need only count answers per cut because the batch was chosen before any answers were seen. Each possible count vector adds the number of disagreements to each band. A batch wins if every count vector leads to a winning state with one fewer round and the remaining budget. The same five representative placements used in Euler's lower bound make every other site equivalent to a known cut or constant. Off-alphabet replies can be mapped into a binary reply without increasing the lie count.

For the final batch, surviving opposite-verdict bands i<j have disjoint transcript sets iff their honest words are separated by at least 2e+1−d_i−d_j. This gives a covering demand on the interval of allowed cuts from i through j−1. Process constraints by right endpoint: add the maximum deficit there at the rightmost cut. An optimum respecting previous greedy placements can shift the required additional copies to the rightmost cut, since later intervals containing a shifted copy still contain its new position, and previous demands are already met by greedy copies. This starts from the [guard versus reconstruction atlas card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/guard-task-quotient-raw-span-two-rows-same-verdict.md): a fresh transcript changes which pairs must be separated. This is a finite query-complexity certificate, not a prime-gap or prime-wall bound.

```js
function table(e){
const clip=x=>Math.min(x,e+1), M=new Map();
function fixed(d){let v=[0,0,0,0];for(let j=1;j<5;j++)if(d[j]<=e){let s=0;for(let i=j-1;i>=0;i--){s+=v[i];if((j-i)%2&&d[i]<=e)v[j-1]=Math.max(v[j-1],2*e+1-d[i]-d[j]-s);}}return v.reduce((a,b)=>a+b);}
function endings(d,a,b,c,f){let out=new Map(),k=a+b+c+f;
for(let w=0;w<=a;w++)for(let x=0;x<=b;x++)for(let y=0;y<=c;y++)for(let z=0;z<=f;z++){let p=w+x+y+z;let q=[p,p+a-2*w,p+a+b-2*(w+x),p+a+b+c-2*(w+x+y),k-p].map((x,i)=>clip(x+d[i]));out.set(q.join(),q);}
return out.values();}
function can(d,r,k){if(fixed(d)<=k)return true;if(r<=1)return false;
let key=d.join()+":"+r+":"+k;if(!M.has(key)){let win=false;
outer:for(let j=1;j<=k;j++)for(let a=0;a<=j;a++)for(let b=0;b<=j-a;b++)for(let c=0;c<=j-a-b;c++){
let valid=true;
for(const h of endings(d,a,b,c,j-a-b-c))if(!can(h,r-1,k-j)){valid=false;break;}
if(valid){win=true;break outer;}
}
M.set(key,win);
}return M.get(key);}
let out=[];for(let r=1;r<=5;r++){let k=out.length?out.at(-1):fixed([0,0,0,0,0]);while(k>0&&can([0,0,0,0,0],r,k-1))k--;out.push(k);}return out;
}
const expected = [[4,3,3,3,3],[12,7,6,6,6],[20,11,10,9,9],[28,16,14,13,12]];
for(let e=0;e<=3;e++)if(table(e).join()!==expected[e].join())throw Error("budget "+e);
```

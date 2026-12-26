# Six-trit budget lookahead: the literal k=4 candidate survives 80 inverse odds

For the [first synchronized depth-34 ascent ray](https://github.com/eliottcassidy2000/each-problem/commit/9aaadf58d1128de30a71cb7d2d56c0b9f7b35db9), fix k=4. The larger seed is 76,154,559,487 and its last predescent shortcut target is Y=139,105,294,994; its own forward slope there is 3^22/2^34. The smaller synchronized source n−4 gives equality. A separate [literal H70 control](https://github.com/eliottcassidy2000/each-problem/commit/e97857080a21b5c9ed2b0b2c89f95641a58d44a1) and the reported H76 full scan find no strict terminal rival. The exact lookahead below finds none through **H80**, with 124,777,360 visited prefixes (50,849,849 certified early stops). H76 replays with 55,451,283 prefixes instead of 169,819,447. These counts are not the sizes of the fully expanded trees.

This excludes every strict earlier raw or shortcut join using ≤58 inverse odds, since appending the rest of the forward ascent adds at most 22 odds and preserves the ratio of the two forward slopes. At a named earlier endpoint with a forward odds already spent, the sharper inherited ceiling is H−(22−a). No assertion of all-depth ordinary equality-only behavior or convergence is made.

## Exact lookahead
At inverse depth h, write M_h for the maximum E satisfying 2^E 3^22 < 2^34 3^h (and use −1 for no nonnegative E). The differences M_h−h are nondecreasing on the admissible range. The cost test at a node (r,E) is E≤M_r. At any subsequent node every added odd inversion requires at least one extra halving exponent. Consequently any full-budget extension must satisfy E≤M_H−(H−r) at the current node; call the difference between the right side and E the slack.

After the first inversion the target is odd. A precomputed function on the next six low trits gives the exact minimum **extra** exponent sum E_tail−6 for six inverse odds if that minimum is ≤8, and the value 9 otherwise. This is a finite register: any exponent word requiring at most eight excess can be enumerated directly and is feasible exactly on the residue 2^(−E_tail)C mod 3^6. All intermediate outputs are positive for every positive target in an eligible class: legal steps divide the positive odd numerator by three.

At a node with at least six odds left, if E+5>M_(r+5), a crossing in the next five moves is impossible, since M_h−h is nondecreasing and all added costs are ≥1. If the six-step minimum excess also exceeds the slack (and slack≤8), no later strict crossing can pass that six-step prefix. This permits the early stop. No approximate real logarithms or assumptions on future dynamics enter.

## Exact replay (JavaScript)
```js
function fastTerm(H) {
 const y=139105294994n, P2=Array.from({length:220},(_,i)=>1n<<BigInt(i)),P3=Array.from({length:220},(_,i)=>3n**BigInt(i));
 const T=6,D=3**T,S=8,md=BigInt(D), min=new Uint8Array(D).fill(S+1);
 function gen(r,E,C,P){if(r===T){let z=C%D;for(let j=0;j<E;j++)z=(z+(z%2)*D)/2;min[z]=Math.min(min[z],E-T);return;}
 for(let e=1;E+e<=S+r+1;e++)gen(r+1,E+e,2**e*C+P,P*3);}
 gen(0,0,0,1);
 const cap=[];for(let r=0;r<=H;r++){let E=0;while(P2[E+1]*P3[22]<P2[34]*P3[r])E++;cap[r]=P2[E]*P3[22]<P2[34]*P3[r]?E:-1;}
 let nodes=0,skip=0,hit=null;const w=[];
 function dfs(x,r,E){
  nodes++;
  if(r&&E<=cap[r]){hit={r,E,w:w.slice(0,r),x:String(x)};return true;}
  if(r===H)return false;
  const slack=cap[H]-E-(H-r),a=x%3n;if(!a)return false;
  if(r&&H-r>=T&&slack<=S&&E+T-1>cap[r+T-1]&&min[Number(x%md)]>slack){skip++;return false;}
  let e=a===1n?2:1;if(r===0&&a===1n)e=0;
  for(let num=x*P2[e];e<=slack+1;e+=2,num*=4n){w[r]=e;if(dfs((num-1n)/3n,r+1,E+e))return true;}
  return false;
 }
 dfs(y,0,0);return {H,nodes,skip,hit,cap:cap[H]};
}
for(const [H,nodes,skip] of [[76,55451283,22599673],[80,124777360,50849849]]){
 const r=fastTerm(H);
 if(r.hit||r.nodes!==nodes||r.skip!==skip)throw Error(JSON.stringify(r));
 console.log(r);
}
```

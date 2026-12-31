# S570: all-order antipodal transversal LRC and exact tightness through n=40

Read the [actual S570 source](https://github.com/eliottcassidy2000/math/blob/c5ed6acc155afeb63ae5862d49ba139bb43b4638/04-computation/lrc_64_worry_classes_s570.py). It exhausts n=14 least-positive transversals of the antipodal pairs {i,27−i}, but its numerical merge into 64 round tournament classes leaves an explicit lift gap. One can bypass that container completely for the literal transversal family.

**All-order theorem:** for every n≥3, any speed set choosing exactly one member of each pair {i,2n−1−i}, 1≤i≤n−1, has loneliness at least 1/n. There are only THREE necessary named clocks, uniformly over every order.

* If n is absent, t=1/n works: all speeds from 1..2n−2 except n are nonzero modulo n.
* If n is present but 1 is absent, t=1/(2n) works: every speed lies in [2,2n−2].
* If n and 1 are both present, their partners n−1 and 2n−2 are absent. Consequently no speed is a multiple of n−1, and t=1/(n−1) gives even stronger clearance ≥1/(n−1).

No round-class calculation, primitivity condition or numerical census is used. In particular every n14 transversal is rigorously lonely. This does not prove a bound for other representatives of the same circular/tournament class.

**Exact tightness through n=40:** for n=3,4 and 7≤n≤40 there are exactly two tight unnormalized transversals: the AP [1,n−1] and its all-even scaled version 2[1,n−1]. For n=5,6 there is precisely one further primitive tight row: [1,3,4,7] and [1,3,4,5,9], respectively. At n14 only the AP is primitive, reproducing the source's 8191-card observation. The strict-clock decision tree has at most 11 nodes at each n≤40; this is an exact logical certificate over 2^(n−1) choices, not a per-row scan. No all-order assertion of tightness uniqueness beyond n40.

## Cube compiler

At any reduced t=a/q with q≤4n−4 (the complete critical maximin grid), each antipodal pair independently allows neither, either, or both choices. Thus the strict-winning choices form a Boolean cube requiring some bits to be one and some zero. Remove cubes contained in another. A tight row must avoid every winning cube, so the complement is a CNF with one clause per surviving cube. Unit propagation: if every required literal but one is already fixed true, the last must be false; if all true, branch impossible. If no still-possible cubes remain, the rest of the bits are free. Split on a smallest unresolved cube otherwise. All calculations use exact integer distances. This is an elementary exhaustive search in the cube cover, rather than a reliance on self-converse class realizability. Each input row is guaranteed weakly feasible by the three-clock theorem.

Results: n3/4 tight counts2, n5/6 counts3, all n7..40 counts2. The all-even mask has the bits for odd i high, because C=2n−1 is odd. In the two small exceptional orders the extra primitive row has mask2 (only i=2 high). DPLL leaves can be represented by forced-one and free masks, yielding for every n≥7 exactly the two singleton assignments described above.

## Replay

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function build(n){
 const C=2*n-1,F=(1n<<BigInt(n-1))-1n,M=new Map;
 for(let q=2;q<=2*(C-1);q++)for(let a=1;2*a<=q;a++)if(gcd(a,q)===1){
  let one=0n,zero=0n,ok=true;
  for(let i=1;i<n;i++){
   let x=a*i%q,y=a*(C-i)%q,l=n*Math.min(x,q-x)>q,h=n*Math.min(y,q-y)>q;
   if(!l&&!h){ok=false;break}let b=1n<<BigInt(i-1);
   if(!l)one|=b;if(!h)zero|=b;
  }
  if(ok)M.set(one+","+zero,[one,zero])
 }
 let arr=[...M.values()].sort((a,b)=>(a[0]|a[1]).toString(2).replaceAll("0","").length-(b[0]|b[1]).toString(2).replaceAll("0","").length),min=[];
 for(let x of arr)if(!min.some(y=>(x[0]&y[0])===y[0]&&(x[1]&y[1])===y[1]))min.push(x);
 return [F,min]
}
for(let n=3;n<=40;n++){
 let [F,min]=build(n),sol=new Set;
 function dfs(one,zero){
  let cs=min.filter(([a,b])=>!((a&zero)|(b&one)));
  while(true){let changed=false,f=one|zero;
   for(let [a,b] of cs){let u=(a|b)&~f;if(!u)return;
    if(!(u&(u-1n))){if(a&u)zero|=u;else one|=u;changed=true;break}
   }
   if(!changed)break;
   cs=cs.filter(([a,b])=>!((a&zero)|(b&one)));
  }
  if(!cs.length){let u=F&~(one|zero);for(let x=u;;x=(x-1n)&u){sol.add(one|x);if(!x)break}return}
  let b=0n,best=Infinity,f=one|zero;
  for(let [a,z]of cs){let u=(a|z)&~f,t=u.toString(2).replaceAll("0","").length;if(t<best){best=t;b=u&-u}}
  dfs(one|b,zero);dfs(one,zero|b)
 }
 dfs(0n,0n);let even=0n;for(let i=1;i<n;i+=2)even|=1n<<BigInt(i-1);
 let expected=new Set([0n,even]);if(n===5||n===6)expected.add(2n);
 if(sol.size!==expected.size||[...sol].some(x=>!expected.has(x)))throw Error("tight classification");
}
```

The all-order lower bound is a direct constructive answer for the actual residue-transversal family, rather than the archive's open class-lift lemma. The primitive nontransversal V* and large carries still require additional information. Archive lenses: [one-sided endpoint gap](https://github.com/eliottcassidy2000/math/commit/7c3f57b6122e36780b9c27986fcacb132ccd58e0), [opposite endpoint pulses](https://github.com/eliottcassidy2000/math/commit/740466f59438c622c7cacd138e6bb05c0f067dcb), [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). Compare Gauss's [primitive comb law](https://github.com/eliottcassidy2000/each-problem/commit/ce451017216f323ef41dc6f0995f66072f9d2e46): the literal antipodal choices give the missing finite cover without requiring a universal shape-rigidity statement.

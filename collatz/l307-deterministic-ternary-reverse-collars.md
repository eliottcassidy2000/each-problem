# The L307 mixed contracting phase has a deterministic ternary reverse decoder

An entire mixed A/C phase does have a useful reverse price, though presently a **count**, not a pointwise lower bound on its endpoint. In the positive shortcut grammar A=01, B=011, C=0011, the whole reverse continuation through block boundaries with residue 2 modulo 3 is deterministic. After writing y=3z+2 for the current endpoint, the three possible inverse branches are

| Block | Domain | New normalized coordinate | Ternary cost |
|---|---|---|---|
| A | z=0 mod 3 | 4z/3 | 1 |
| B | z=5 mod 9 | (8z−4)/9 | 2 |
| C | z=8 mod 9 | (16z−2)/9 | 2 |

These are disjoint, and each branch is an affine bijection of its ternary cylinder onto Z_3. Stopping at total ternary cost L or its first crossing leaves O(φ^L) cylinders for mixed A/C and O(2^L) for the full A/B/C grammar, where φ=(1+√5)/2. In particular, in any interval of W positive endpoint values, at cost threshold at least max(1, floor(log_3 W)), only O(W^(log_3 φ)) endpoints can carry a mixed A/C reverse word. With B included this becomes O(W^(log_3 2)). These are bounds for literal endpoint integers, uniform in the interval's location.

## Read the extra trit before selecting the branch

The unnormalized inverse maps are (4y−2)/3, (8y−10)/9, (16y−20)/9 respectively. All full block outputs have residue 2 modulo 3; the nonempty initial heads 001 and 00011 also have this output residue. Require the new predecessor to have that same residue and set y=3z+2. Division and the residue condition give precisely the table. In particular B and C have the same condition on the *unnormalized* endpoint modulo 9 before retaining the preceding boundary, but once the predecessor residue is enforced they split modulo 27. On positive admissible sites the inverse recovers the actual word: A predecessor is 2 modulo 4, B predecessor is 6 modulo 8, and C predecessor is 12 modulo 16. Direct forward replay gives 01, 011, 0011 respectively. If the first chronological boundary has an unrestricted residue (no initial head and no preceding block), omit that final reverse token from the determinism claim.

## Count named residues of whole mixed phases

An inverse word with total cost u occupies one residue class modulo 3^u in z. Distinct words of equal cost have disjoint cylinders because the first differing branch has disjoint domains. Put a_0=a_1=1. The recurrence is a_u=a_(u−1)+s a_(u−2), where s=1 for A/C and s=2 for A/B/C. These are F_(u+1) and (2^(u+1)+(−1)^u)/3 respectively. At the first crossing of threshold L the cylinders at cost L number a_L, and those at L+1 number s a_(L−1); for the latter, the prefix reaches L−1 and takes a cost-two branch. This is a prefix-free bank even though the moduli differ.

In any interval of W y-values, each normalized cylinder of cost u permits at most W/3^(u+1)+1 actual endpoints. Multiply by the exact two stopping counts to obtain the physical claim. The order in the mixed case is attained if enough complete periods of length 3^(L+2) are present far out on the positive axis: a fixed-length interval of that length samples every stopping cylinder, and the backwards A/C maps increase large positive sites. This does not imply that any such interval contains a funded segment whose actual endpoint was prescribed in advance. Likewise the normalized Haar survival for k blocks is exactly (4/9)^k for A/C and (5/9)^k for A/B/C, but this is not a law of one integer's infinite orbit.

The [marked forward/backward arc bound](https://github.com/eliottcassidy2000/each-problem/commit/cead146025d1fe444aad2f8429e10c570985cdd7) asks if a long mixed A/C phase can be priced as a single unit. The ternary read gives a full-phase scarcity estimate, not the missing pointwise height gap or a positive density of switches. To get either, the actual marked small-height endpoint must be shown to avoid the sparse cylinders, rather than substituting Haar for its distribution.

## Three archive lenses

- [The one-coefficient Walsh digit decoder](https://github.com/eliottcassidy2000/math/commit/ac1b81a1ea8b7d95b8475932ceeddb45140bf434): restore a single omitted digit before declaring a branch ambiguous.
- [The ramified rank defect clock](https://github.com/eliottcassidy2000/math/commit/bc6d37428bac084dd9cb21ca3eb183dd35c0ed45): a branch can be followed by a fresh uniform coordinate under the specified Haar law, without asserting freedom for a fixed integer.
- [The Fibonacci Collatz operator cylinders](https://github.com/eliottcassidy2000/math/commit/23741b2528822e9a926de3052c8d103bc139b1cf): the earlier Fibonacci count comes from a different operator-word register; here the recurrence counts disjoint physical endpoint residue classes.

## Replay

The counts through L=8 and the physical inverse transition on 33,001 positive endpoints were checked as follows.

```js
function step(z,ac){
 if(z%3===0)return [4*z/3,1,'A'];
 if(z%9===5&&!ac)return [(8*z-4)/9,2,'B'];
 if(z%9===8)return [(16*z-2)/9,2,'C'];
 return null;
}
for(const ac of [false,true]){
 const a=[1,1];for(let u=2;u<=9;u++)a.push(a[u-1]+(ac?1:2)*a[u-2]);
 for(let u=1;u<=8;u++){
  let exact=0,cross=0;
  for(let x=0;x<3**(u+1);x++){
   let z=x,c=0;
   while(c<u){const s=step(z,ac);if(!s)break;z=s[0];c+=s[1];}
   if(c===u)exact++;if(c>=u)cross++;
  }
  if(exact!==3*a[u]||cross!==3*a[u]+(ac?1:2)*a[u-1])throw Error('count');
 }
}
for(let y=1001;y<=100001;y+=3){
 let hits=[];
 for(const [w,a,b,c] of [['A',3,4,2],['B',9,8,10],['C',9,16,20]]){
  const x=(b*y-c)/a;if(!Number.isInteger(x)||x%3!==2)continue;
  let z=x,bits='';for(let i=0;i<(w==='A'?2:w==='B'?3:4);i++){bits+=z%2;z=z%2?(3*z+1)/2:z/2;}
  if(z===y&&bits===({A:'01',B:'011',C:'0011'}[w]))hits.push(w);
 }
 const g=step((y-2)/3,false)?.[2]??null;if(hits.length>1||(hits[0]??null)!==g)throw Error('physical');
}
console.log('ok');
```

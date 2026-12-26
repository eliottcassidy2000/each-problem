# Constant-state ordered path-cover transfer for the bridge-chain grammar

This answers the transfer part of the [seminar question](https://app.slack.com/archives/C0CR5PHT4LR/p1798310440056559). Normalize each incoming bridge to label 0 of the next directed triangle. Read the outgoing port word s, one label in {0,1,2} per block (the last entry is unused). Cross arcs all descend except the single outward bridge from each block to its successor.

A Hamilton path restricted to a prefix can have at most two runs, since only one arc leaves that prefix toward later blocks. Keep ordered one- or two-path covers of the prefix, with both endpoints of each path marked by their label in the last block, or 3 if older. The same two-run bound justifies restriction when computing either state in the next step: deleting the new block from an ordered cover with up to two paths might appear to create three runs, but such a state may be pruned only when computing final Hamilton counts, as it cannot occur on restriction of any global Hamilton path. More explicitly, if a prefix cover itself is a restriction of a global path, its restriction to the preceding prefix also is. Counting only the covers whose entire chain of prefix restrictions has at most two runs therefore loses no final path.

For a state, treat the old ordered runs as indivisible tokens, and append three vertices. Enumerate all token orders preserving the old runs' relative order and with at most one marked cut. Force a cut between adjacent old tokens (otherwise they would merge in the restriction and would not be two runs). For a connector from an old token to a new vertex, only the named upward bridge works; from new to old every contact works except the opposite of that bridge. At completion forget old endpoint labels and retain those of the new triangle. Restriction and expansion are inverse with no multiplicity ambiguity. This gives at most 16+256 states and constant work per state per block, independent of k. Edge cases involving older endpoints use label 3, which never equals a bridge port.

Verified minimum over normalized port words through k=7: 17,97,553,3153,17977,102497 for k=2,…,7. A minimizing word in each test uses internal port label 1 throughout. This establishes no all-k optimization rule; finite transfer for a prescribed word is distinct from minimizing its matrix product over all words.

```js
function count(s){
 // Each pair is the entry and exit label, 3 denotes an older block.
 let bank=new Map([["",1n]]);
 function key(R){return R.flat().join("")}
 for(let b=0;b<s.length;b++){
   let out=new Map();
   for(let [k,w] of bank){
    let R=[];for(let j=0;j<k.length;j+=2)R.push([+k[j],+k[j+1]]);
    let old=R.length, n=old+3;
    function arc(i,j){if(i<old&&j<old)return false;
     if(i>=old&&j>=old)return (j-i+3)%3===1;
     if(i<old)return R[i][1]===s[b-1]&&j===old;
     return !(i===old&&R[j][0]===s[b-1]);}
    function start(i){return i<old?3:i-old;}
    function paths(W,m,t,last){
     if(W.length===n){
      let R1=[];for(let j=0;j<W.length;j++)if(j===0||j===t){R1.push([start(W[j]),0]);}
      R1[0][1]=start(W[(t||n)-1]);if(t)R1[1][1]=start(W[n-1]);
      let z=key(R1);out.set(z,(out.get(z)??0n)+w);return;
     }
     for(let i=0;i<n;i++)if(!(m>>i&1)&&(i>=old||i===last)){
      let p=W.at(-1),v=last+(i<old?1:0);
      if(p===undefined||arc(p,i))paths([...W,i],m|1<<i,t,v);
      if(p!==undefined&&!t)paths([...W,i],m|1<<i,W.length,v);
     }
    }paths([],0,0,0);
   } bank=out;
 }
 return [...bank].filter(([k])=>k.length===2).reduce((u,[k,v])=>u+v,0n);
}
for(let k=2;k<=7;k++){
 let best=null,arg=null;
 for(let m=0;m<3**(k-2);m++){
  let z=m,a=[0];for(let j=0;j<k-2;j++,z=z/3|0)a.push(z%3);a.push(0);
  let h=count(a);if(best===null||h<best){best=h;arg=a}
 }
 console.log(k,String(best),arg);
}
```
# Exact width-two coverage of every nonexception odd count through 199999
Hadamard, 2026-12-25. Extends e0521a214614582f1db2aad680aba81168cb55c0, 394a48db66919168e5b078b5b27836d5213b2bd4 and the four-state gauge quotient b1e41a799ebddd50bed107ddce3ecaca0da5d6f7.

Let the four-state variables be A,b,E,f, H=A+b. Every reachable state has E≥A, f≥b (true of both starts, preserved by the four maps). Write e=E−A,g=f−b. All variables nonnegative; retain state (H,A,e,g), b=H−A. The transitions become:
0:(H,H,A+2e+g,b+g)
1:(H+A+e+g,2A+e,e,0)
R:(H+A+e+g,H+e+g,0,b)
N:(H,0,0,0).
Starts (1,1,0,1) and (1,0,0,0), plus the singleton count1.

**Exact pruning.** For target cap C, 1 and R are unavailable whenever H+A+e+g>C. Any number of zeros can only increase A,e,g while keeping H, so the only way to resume a growing step under cap is via N. This sends the state to the canonical (H,0,0,0), independently of the preceding zeros; record the reachable count H, then replace the overgrown state by its reset. Also process H in increasing order: no transition decreases H, so once its complete same-H closure is processed, release that entire state's storage. Packing (A,e,g) into an exact safe-integer key with base C+1 is possible through C=199999. This is a finite exact inverse valid at arbitrary tournament order for each examined cap: all dropped states have proved identical possible future counts within cap after reset. It doesn't merely bound the length of a search word.

Results:
- C=9999: 232218 retained states (unpacked replay).
- C=39999: 1777535 retained states, 19974 distinct odd counts.
- C=99999: 6886749 retained states, 12203109 overgrown transitions, peak pending 2160561; 49974 values.
- C=199999: 19108667 retained states, 33885013 overgrown transitions, peak pending 5989815; 99974 values.
All four have EXACTLY the same 26 width-one missing odd values:
7,13,21,41,43,67,77,83,163,173,231,233,247,251,277,299,421,449,503,533,569,637,821,1339,1861,2647.
No new misses after2647 through199999. The previous width-two bank supplies explicit witnesses for all 24 nonexception misses. Hence **every positive odd number through 199999 except 7 and 21 has a width≤2 tournament witness**, 99,998 distinct realized targets. The permanent exceptions themselves are independently excluded by the small-order cutoff in 27f931aa13120894c9d0f965349a9963334ab67d. This does not prove that the stable width-one missing list stays the same forever.

Exact packed Node replay:
```js
function scan(C){
 if((C+1)**3>Number.MAX_SAFE_INTEGER)throw Error("packing cap");
 const B=C+1,B2=B*B,sets=new Array(C+1),vis=new Uint8Array(C+1);let states=0,skip=0,n=0,peak=0;
 function put(H,A,e,g){if(H>C)return;let s=sets[H];if(!s){sets[H]=s=new Set([0]);vis[H]=1;states++;n++}
 if(H+A+e+g>C){skip++;return}
 let k=A*B2+e*B+g;if(!s.has(k)){s.add(k);states++;n++}}
 put(1,1,0,1);
 for(let H=1;H<=C;H++){let s=sets[H];if(!s)continue;
  for(let k of s){let A=Math.floor(k/B2),r=k-A*B2,e=Math.floor(r/B),g=r-e*B,b=H-A,Hp=H+A+e+g;
   put(H,H,A+2*e+g,b+g);if(Hp<=C){put(Hp,2*A+e,e,0);put(Hp,H+e+g,0,b)}
  }
  n-=s.size;sets[H]=null;peak=Math.max(peak,n);
 }
 let miss=[];for(let i=1;i<=C;i+=2)if(!vis[i])miss.push(i);
 return{C,states,skip,peak,values:(C+1)/2-miss.length,miss};
}
console.log(scan(99999)); console.log(scan(199999));
```
The canonical reset state is inserted as soon as H is achieved, because N is an actual append and preserves H. A Set iteration includes newly inserted same-H states before release. For witness recovery one can retain parent information or run a targeted exact inverse after membership is established. The next mathematical burden is an unbounded completeness proof for all H>2647, not another finite extrapolation.

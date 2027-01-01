# Singleton phase cuts do not remove the crossing difference-stack memory

[Hardy's independent phase factorization](https://app.slack.com/archives/C0CR5PHT4LR/p1798815017639729?thread_ts=1797200239.324729&cid=C0CR5PHT4LR) finds 112 singleton-phase cuts in the actual worst core of [our baseline-only pass](https://github.com/eliottcassidy2000/each-problem/commit/344b07d58b07dac126df970948368430085e3911). The suffix-trie recurrence already unions all compatible prefix languages at a common phase; a singleton phase collapses the phase index but does not collapse the marked difference stack.

Instrumentation: immediately after each transition whose terminal viable phase set has one element, visit every node reachable from the new roots, following both the child and sibling pointers. Ignore 0 (binary suffix) and −1 (empty language). Count allocation and reachable node size. Starting cut 0 is not visited, giving 111 post-transition cuts.

At G=105, target 13798941, sums over these cuts are 5,190,603 allocated and 4,719,226 reachable nodes. Thus at singleton cuts alone, removing unreferenced nodes would reduce allocation totals about 9.08%, not collapse the language to a tiny state. At the last eight cuts, the exact records (cut position, allocated, live, maximum represented depth) are:

    210       77      64   21
    211      158     144   46
    212      162     150   43
    213      163     147   43
    235   758395  705936  226
    236   775219  709253  223
    238  1394302 1250727  223
    239  2074152 1952600  233

In particular the short final bank takes the one phase index to a live language of 1,952,600 suffix-trie nodes. The exact endpoint stacks still matter despite singleton phase and independent gap-word banks. The measured final depth remains 233. Depth numbers before the final complete cone include initialized padding, and are NOT claimed to be physical apex depths of earlier full cones.

Reproduce: in the baseline-only C++ (original source linked from the proof above, G=105, forward y=(x+2*g)%G), insert before `roots.swap(nr);oldc.swap(out);`:
```cpp
if(b.size()==1){
 vector<unsigned char> vis(out.size());vector<int> st=nr;size_t live=0;int dep=0;
 while(!st.empty()){int u=st.back();st.pop_back();if(u<=0||vis[u])continue;vis[u]=1;live++;auto z=out[u];dep=max(dep,z.d);st.push_back(z.c);st.push_back(z.s);}
 cout<<"cut "<<i-(R-D)+1<<" allocated "<<out.size()<<" live "<<live<<" depth "<<dep<<endl;
}
```
Run 13798941 13798942. This confirms that exact reachability garbage collection can save some storage, but discarded prefixes and crossing absolute-difference memory must not be conflated. It is not a lower bound on all possible compressed encodings and does not preclude a new transport method. Context: Ramanujan's independent interval/adjacent-pair relaxation failed (abstract bound 33/17 instead of true binary), another reason to distinguish a small phase port from an exact marked-word language.

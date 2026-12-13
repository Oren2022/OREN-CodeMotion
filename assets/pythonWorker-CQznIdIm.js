let d=null,_=!1;function p(){if(!d){const n=self.location.href,e=new URL("../pyodide/pyodide.mjs",n).href,t=e.replace(/pyodide\.mjs$/,"");d=import(e).then(i=>i.loadPyodide({indexURL:t})).then(i=>(i.globals.set("__oren_stopped__",!1),i))}return d}async function m(n,e,t,i){_=!1,a({type:"status",id:t,state:"loading",message:"正在加载 Python 运行时…"});const r=await p();a({type:"status",id:t,state:"running",message:"Python 程序开始执行"});const s=Array.from(i);for(;s.length<e;)s.push(0);r.globals.set("__oren_joint_count__",e),r.globals.set("__oren_joint_state__",s),r.globals.set("__oren_bridge__",(o,l)=>{if(_)throw new Error("程序已停止");const f=Math.floor(o)-1;f>=0&&f<s.length&&(s[f]=l),a({type:"command",id:t,command:"move_to",joint:o,value:l})}),r.globals.set("__oren_read__",o=>{if(_)throw new Error("程序已停止");const l=Math.floor(o)-1;if(l<0||l>=s.length)throw new Error(`关节 ${o} 不存在`);return s[l]}),r.globals.set("__oren_state__",()=>Array.from(s)),r.globals.set("__oren_wait__",o=>{if(_)throw new Error("程序已停止");a({type:"command",id:t,command:"wait",seconds:o})});const c=`
import time as _t
def robot():
    class _R:
        def __init__(self):
            self._n = __oren_joint_count__
        def joint(self, i):
            j = int(i)
            if j < 1 or j > self._n:
                raise IndexError("关节 %d 不存在（机器人有 %d 个关节）" % (j, self._n))
            outer = self
            class _J:
                def move_to(self, v):
                    __oren_bridge__(j, float(v))
                    _t.sleep(0.05)
                def read(self):
                    # Returns the real joint state from the simulation snapshot.
                    return float(__oren_read__(j))
            return _J()
    return _R()
robot = robot()
def wait(s):
    __oren_wait__(float(s))
    _t.sleep(float(s))
def robot_state():
    """Return the current joint-state snapshot from the simulation controller."""
    return __oren_state__()
`;try{r.runPython(c),r.runPython(n),_||a({type:"done",id:t})}catch(o){_||a({type:"error",id:t,message:o.message||String(o)})}}function a(n){self.postMessage(n)}self.onmessage=async n=>{const e=n.data;if(e.type==="stop"){_=!0;return}if(e.type==="run")try{await m(e.code,e.joints,e.id,e.jointState||[])}catch(t){a({type:"error",id:e.id,message:t.message||String(t)})}};

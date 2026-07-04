type State = "red" | "yellow" | "green";

type transisi = {
    red: "green";
    green:"yellow";
    yellow: "red";
};

class lampujalan<S extends State> {
    constructor (private state: S){}
        getState(): S {
            return this.state;
        }
    
      transition<N extends transisi[S]>(next: N): lampujalan<N> {
    console.log(`🚦 ${this.state} → ${next}`);
    return new lampujalan(next);
  }
}

const step1 = new lampujalan("red");
const step2 = step1.transition("green");
const step3 = step2.transition("yellow");
const step4 = step3.transition("red");


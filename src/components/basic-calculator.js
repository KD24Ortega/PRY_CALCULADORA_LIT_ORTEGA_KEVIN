import { LitElement, html } from "lit";

export class BasicCalculator extends LitElement {
    
    render() {
        return html`

            <div class="card bg-dark text-white p-2">
                <div class="card-header">
                    <input type="text"
                            class="form-control text-end fs-3"
                            .value="${this.display}"
                            disabled>
                </div>
                <div class="card-body">
                    <div class="row g-2 mb-2">
                        <div class="col-3"><button class="btn btn-light w-100 btn-lg btn-number" data-value="1">1</button></div>
                        <div class="col-3"><button class="btn btn-light w-100 btn-lg btn-number" data-value="2">2</button></div>
                        <div class="col-3"><button class="btn btn-light w-100 btn-lg btn-number" data-value="3">3</button></div>
                        <div class="col-3"><button class="btn btn-warning w-100 btn-lg btn-operator" data-operator="+">+</button></div>
                    </div>
                    <div class="row g-2 mb-2">
                        <div class="col-3"><button class="btn btn-light w-100 btn-lg btn-number" data-value="4">4</button></div>
                        <div class="col-3"><button class="btn btn-light w-100 btn-lg btn-number" data-value="5">5</button></div>
                        <div class="col-3"><button class="btn btn-light w-100 btn-lg btn-number" data-value="6">6</button></div>
                        <div class="col-3"><button class="btn btn-warning w-100 btn-lg btn-operator" data-operator="-">-</button></div>
                    </div>
                    <div class="row g-2 mb-2">
                        <div class="col-3"><button class="btn btn-light w-100 btn-lg btn-number" data-value="7">7</button></div>
                        <div class="col-3"><button class="btn btn-light w-100 btn-lg btn-number" data-value="8">8</button></div>
                        <div class="col-3"><button class="btn btn-light w-100 btn-lg btn-number" data-value="9">9</button></div>
                        <div class="col-3"><button class="btn btn-warning w-100 btn-lg btn-operator" data-operator="*">*</button></div>
                    </div>
                    <div class="row g-2 mb-2">
                        <div class="col-3"><button class="btn btn-light w-100 btn-lg btn-number" data-value="0">0</button></div>
                        <div class="col-3"><button class="btn btn-light w-100 btn-lg btn-number" data-value=".">.</button></div>
                        <div class="col-3"><button class="btn btn-danger w-100 btn-lg" id="btn-ac">AC</button></div>
                        <div class="col-3"><button class="btn btn-warning w-100 btn-lg btn-operator" data-operator="/">/</button></div>
                    </div>
                    <div class="row g-2">
                        <div class="col-12"><button class="btn btn-success w-100 btn-lg fs-3" id="btn-equals">=</button></div>
                    </div>
                </div>
            </div>
        `;
  }

  
    createRenderRoot() {
        return this;
    }

    static properties = {
        display: { type: String },
        expression: { type: String }
    }

    constructor() {
        super();
        this.display = "0";
        this.expression = "";
    }

    firstUpdated() {
        this.renderRoot.querySelectorAll(".btn-number")
        .forEach(btn => {
            btn.addEventListener("click", () => {
            const val = btn.dataset.value;
            this.appendNumber(val);
            });
        });

        this.renderRoot.querySelectorAll(".btn-operator")
        .forEach(btn => {
            btn.addEventListener("click", () => {
            const op = btn.dataset.operator;
            this.chooseOperation(op);
            });
        });

        this.renderRoot.querySelector("#btn-equals")
        .addEventListener("click", () => this.compute());

        this.renderRoot.querySelector("#btn-ac")
        .addEventListener("click", () => this.clearAll());
    }

    appendNumber(n) {
        const lastNumber = this.expression.split(/[\+\-\*\/]/).pop();

        if (this.justComputed) {
            this.expression = n;   
            this.display = this.expression;
            this.justComputed = false;
            return;
        }

        if (n === "." && lastNumber.includes(".")) return;

        this.expression += n;
        this.display = this.expression;
    }


    chooseOperation(op) {

        if (this.expression === "") return;

        const lastChar = this.expression.slice(-1);

        if (this.justComputed) {
            this.justComputed = false;
        }

        if ("+-*/".includes(lastChar)) {
            this.expression = this.expression.slice(0, -1) + op;
        } else {
            this.expression += op;
        }

        this.display = this.expression;
    }


    compute() {
        if (this.expression === "") return;

        try {
            const result = Function(`return ${this.expression}`)();
            this.display = String(result);
            this.expression = String(result);
            this.justComputed = true;

        } catch (e) {
            this.display = "Error";
            this.expression = "";
            this.justComputed = false;
        }
    }



    clearAll() {
        this.display = "0";
        this.expression = "";
    }
}

customElements.define("basic-calculator", BasicCalculator);
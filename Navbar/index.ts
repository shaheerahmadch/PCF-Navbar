import { it } from "node:test";
import { IInputs, IOutputs } from "./generated/ManifestTypes";
import "./style.css";

export class Navbar implements ComponentFramework.StandardControl<IInputs, IOutputs> {

    private items: any = [{"Label":"Home","Icon":"home"}, {"Label":"Account","Icon":"user"}, {"Label":"Settings","Icon":"cog"}]; // Define your items here
    private selectedItem: string;
    private _notifyoutput: () => void
    private _container: any

    /**
     * Empty constructor.
     */
    constructor()
    {

    }

    private generateItems(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void, ul: HTMLUListElement): void {
        // Clear existing items
        ul.innerHTML = '';
        this.items.forEach((item: { Label: string | null; Icon: string; }, index: any) => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = '#';
            a.textContent = item.Label;
            a.classList.add('menu-item');
            if(context.parameters.Default.raw === item.Label){
                a.classList.add("activeitemnav")
            }
            //
            //a.innerHTML = `<span class="fontawesome-${item.Icon} ftm"></span>${item.Label}`;
            a.innerHTML = `<span class="fas fa-${item.Icon} ftm"></span>${item.Label}`;

            a.addEventListener('click', (event) => {
                event.preventDefault();
                console.log(`Selected item: ${item.Label}`);
                this.selectedItem = item.Label?item.Label:"";
                notifyOutputChanged();
            });

            li.appendChild(a);
            ul.appendChild(li);
        });
    }

    private getIconClass(item: string): string {
        switch (item) {
            case 'Home': return 'home';
            case 'Demographics': return 'user';
            case 'My Account': return 'cog';
            case 'Messages': return 'envelope-alt';
            case 'Medical Issues': return 'heart';
            case 'Insurance': return 'list';
            case 'History': return 'folder-close';
            case 'Documents': return 'file-alt';
            case 'Contact Us': return 'phone';
            default: return 'default-icon';
        }
    }

    /**
     * Used to initialize the control instance. Controls can kick off remote server calls and other initialization actions here.
     * Data-set values are not initialized here, use updateView.
     * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to property names defined in the manifest, as well as utility functions.
     * @param notifyOutputChanged A callback method to alert the framework that the control has new outputs ready to be retrieved asynchronously.
     * @param state A piece of data that persists in one session for a single user. Can be set at any point in a controls life cycle by calling 'setControlState' in the Mode interface.
     * @param container If a control is marked control-type='standard', it will receive an empty div element within which it can render its content.
     */
    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void, state: ComponentFramework.Dictionary, container: HTMLDivElement): void {
        const link = document.createElement('link');
        link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.3/css/all.min.css';
        link.rel = 'stylesheet';
        document.head.appendChild(link);
        this._container = container;
        this.selectedItem =''
        this._notifyoutput = notifyOutputChanged;
        this.items = context.parameters.Items.raw ? JSON.parse(context.parameters.Items.raw) : this.items;

        // Add control initialization code
        const wrapper = document.createElement('div');
        wrapper.id = 'wrapper';

        const leftSection = document.createElement('div');
        leftSection.classList.add('left-section');
        
       

        const ul = document.createElement('ul');
        ul.id = "yabaua";
        ul.classList.add('nav');
        if(context.parameters.PaddingTop.raw){
            ul.style.paddingTop = context.parameters.PaddingTop.raw+"px";
        }

        // Add logo
        const logoLi = document.createElement('li');
        logoLi.id = 'logo';
        const logoImg = document.createElement('img');
        logoImg.src = 'https://198.154.220.249/~healncur/wphnc/wp-content/uploads/2014/02/footerlogo.jpg';
        logoLi.appendChild(logoImg);
        ul.appendChild(logoLi);

        this.generateItems(context, this._notifyoutput, ul);

        leftSection.appendChild(ul);
        wrapper.appendChild(leftSection);
        container.appendChild(wrapper);
    }

    /**
     * Called when any value in the property bag has changed. This includes field values, data-sets, global values such as container height and width, offline status, control metadata values such as label, visible, etc.
     * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to names defined in the manifest, as well as utility functions
     */
    public updateView(context: ComponentFramework.Context<IInputs>): void {
        
        
        this.items = context.parameters.Items.raw ? JSON.parse(context.parameters.Items.raw) : this.items;
        const ul = document.querySelector('#wrapper .left-section .nav');
        let item = document.getElementById("yabaua") ;
        if(context.parameters.PaddingTop.raw && item){
            item.style.paddingTop= context.parameters.PaddingTop.raw+"px";
        }
        if (ul) {
            this.generateItems(context, this._notifyoutput, ul as HTMLUListElement);
        }
    }

    /**
     * It is called by the framework prior to a control receiving new data.
     * @returns an object based on nomenclature defined in manifest, expecting object[s] for property marked as "bound" or "output"
     */
    public getOutputs(): IOutputs {
        return {
            SelectedItem: this.selectedItem
        };
    }

    /**
     * Called when the control is to be removed from the DOM tree. Controls should use this call for cleanup.
     * i.e. cancelling any pending remote calls, removing listeners, etc.
     */
    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

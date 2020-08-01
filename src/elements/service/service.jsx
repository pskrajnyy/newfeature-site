import React, { Component } from "react";
import { FiShoppingBag , FiSmartphone, FiMonitor, FiCode, FiPenTool, FiPrinter } from "react-icons/fi";

const ServiceList = [
    {
        icon: <FiMonitor />,
        title: 'Strony Internetowe',
        description: 'Stworzymy silną markę Twojej firmy dzięki profesjonalnej, nowoczesnej i dostosowanej do odbiorcy stronie www.'
    },
    {
        icon: <FiShoppingBag />,
        title: 'Sklepy Internetowe',
        description: 'Pomożemy zwiększyć sprzedaż Twojej firmy dzięki autorskiemu, intuicyjnemu i atrakcyjnemu graficznie e-sklepowi.'
    },
    {
        icon: <FiCode />,
        title: 'Dedykowane aplikacje www',
        description: 'Stworzymy specjalnie dla Ciebie dedykowaną aplikację, dostosowaną do Twoich potrzeb.',
        link: 'webApp'
    },
    {
        icon: <FiSmartphone />,
        title: 'Aplikacje mobilne',
        description: 'Razem z nami możesz zaprojektować i wdrożyć w życie aplikację mobilną dla Twoich klientów.',
        link: 'mobilApp'
    },
    { 
        icon: <FiPenTool />,
        title: 'Projekty graficzne',
        description: 'Projektujemy logo, wizytówki, ulotki i wiele wiele więcej. Podejmiemy się każdego projektu.',
        link: 'graphics'
    },
    { 
        icon: <FiPrinter />,
        title: 'Drukarnia',
        description: 'Wydrukujemy dla Ciebie każdego rodzaju materiały poligraficzne. Wydrukujemy na wszystkim.',
        link: 'printer'
    }
]

class Service extends Component{
    render(){
        return(
            <React.Fragment>
                <div className="row">                    
                    <div className="col-9">
                        <div className="section-title text-left mb--30">
                            <h2>Nasza oferta</h2>
                            <p>Oferujemy szeroki wachlarz usług.</p>
                            <p>Nie widzisz interesującej Cię usługi? Odezwij się do nas, coś wymyślimy.</p>
                            <div className="service-btn">
                                <a className="btn-transparent rn-btn-dark" href="#contact"><span className="text">Skontaktuj się z nami</span></a>
                            </div>
                        </div>
                    </div>                    
                    <div className="col-lg-12 col-12 mt_md--50">
                        <div className="row service-one-wrapper">
                            {ServiceList.map( (val , i) => (
                                <div className="col-lg-4 col-md-6 col-sm-6 col-12" key={i}>
                                    <div className="service service__style--2">
                                        <div className="icon">
                                            {val.icon}
                                        </div>
                                        <div className="content">
                                            <h3 className="title">{val.title}</h3>
                                            <p>{val.description}</p>
                                        </div>
                                    </div>                                    
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}
export default Service;

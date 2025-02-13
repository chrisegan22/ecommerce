import { Column } from "./Column";
import { LogIn } from "./Login";
import { Row } from "./Row";
import { SignUp } from "./SignUp";


export const SiteHeader = ()=> {

    return (
        <Column>
            <Row>
                <h1>Ecommerce App</h1>
                <Row>
                    <button>🛒</button>
                    <SignUp />
                    <LogIn />
                </Row>
            </Row>
        </Column>
    );
};
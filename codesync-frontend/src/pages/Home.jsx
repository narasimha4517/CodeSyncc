import { Link } from "react-router-dom";

function Home() {

    return (

        <div className="home">

            <div className="container text-center">

                <h1 className="display-2 fw-bold text-primary">

                    CodeSync

                </h1>

                <h3 className="mt-3">

                    Real-Time Collaborative Coding Platform

                </h3>

                <p className="mt-3 text-light">

                    Collaborate • Code • Chat • Learn

                </p>

                <div className="mt-5">

                    <Link
                        to="/login"
                        className="btn btn-primary btn-lg me-3 px-5"
                    >

                        Login

                    </Link>

                    <Link
                        to="/register"
                        className="btn btn-success btn-lg px-5"
                    >

                        Register

                    </Link>

                </div>

            </div>

        </div>

    );

}

export default Home;
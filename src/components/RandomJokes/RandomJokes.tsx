import Button from "components/Button/Button";
import Spinner from "components/Spinner/Spinner";
import { ButtonWrapper, JokesContainer, JokeText, RandomeJokesWraper, Error } from "./styles";
import { useAppDispatch, useAppSelector } from "store/hooks";
import { randomJokesActions, randomJokesSelectors } from "store/redux/randomJokes/randomJokesSlice";
import { v4 } from "uuid";

function RandomJokes(){
    const {data,error, status}=useAppSelector(randomJokesSelectors.jokeData)
    const dispatch =useAppDispatch();
    const getJoke = ()=>{
        dispatch(randomJokesActions.getJoke())
    }
    const jokes=data.map((joke)=>{
        return <JokeText key={v4()}>{joke}</JokeText>
    })

    return(
        <RandomeJokesWraper>
            <ButtonWrapper>
             <Button name="Get Jokes" onClick={getJoke}/>
            </ButtonWrapper>
          {status==='loading' && <Spinner/>}
           <JokesContainer>
            <JokeText>{jokes}</JokeText>
           </JokesContainer>
         { status=== 'error' && <Error>{error}</Error>} 
        </RandomeJokesWraper>
    );
    }

    export default RandomJokes
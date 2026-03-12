import styled from "styled-components";
import {
    Link
} from 'react-router-dom';

export const Container = styled.div `
    max-width: 700px;
    background: #FFF;
    border-radius: 4px;
    box-shadow: 0 0 20px rgba(0,0,0,0.2);
    padding: 30px;
    margin: 80px auto;
    h1 {
        font-size: 20px;
        display: flex;
        align-items: center;
        flex-direction: row;
        svg {
            margin-right: 10px;
        }
    }
`;

export const Owner = styled.header `
    display: flex;
    flex-direction: column;
    align-items: center;
    img {
        width: 120px;
        border-radius: 50%;
        margin-top: 20px;
    }   
    h1 {
        font-size: 24px;
        margin-top: 10px;
    }
    p {
        margin-top: 5px;
        font-size: 14px;   
        color: #000;
        line-height: 1.4;
        text-align: center;
        max-width: 400px;
    }
`;

export const Loading = styled.div `
    color: #FFF;
    font-size: 30px;
    font-weight: bold;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
`;

export const BackButton = styled(Link)
`
    border: 0;
    outline: 0;
    background: transparent;
    margin-top: 10px;
    svg {
        color: #000;
    }
`;

export const Issueslist = styled.ul `
    margin-top: 30px;
    
    li {
        display: flex;
        padding: 15px 10px;
        border: 1px solid #eee;
        border-radius: 4px;
        
        & + li {
            margin-top: 10px;
        }
        
        img {
            width: 36px;
            height: 36px;
            border-radius: 50%;
            border: 2px solid #eee;
        }
        
        div {
            flex: 1;
            margin-left: 15px;

            span.state-tag {
                padding-right: 5px;

                }

            strong {
                font-size: 16px;
                
                a {
                    text-decoration: none; 
                    color: #333;
                    transition: 0.3s;
                    
                    &:hover {
                        color: #0071db;
                    }
                }

                div {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 10px;
                    margin-left: 0;
                
                    span {
                        background: #2c1370;
                        color: #eee;
                        border-radius: 2px;
                        font-size: 12px;
                        font-weight: 600;
                        height: 20px;
                        padding: 3px 4px;
                    }
                }
            }
            
            p {
                margin-top: 5px;
                font-size: 12px;
                color: #a8a8a8;
            }
        }
        
        svg {
            color: #000;
        }
    }
`;

export const PageActions = styled.div `
    display: flex;
    justify-content: space-between;
    margin-top: 20px;

    button {
        outline: 0;
        border: 0;
        background: #0071db;
        color: #fff;
        padding: 5px 10px;
        border-radius: 4px;
        font-size: 14px;
        font-weight: 600;
        transition: 0.3s;

        &:disabled {
            cursor: not-allowed;
            opacity: 0.5;
        }
        &:hover:not(:disabled) {
            background: #00a57c;
        }
    }
`;

export const FilterList = styled.div `
    margin-top: 30px;
    display: flex;
    justify-content: center;
    gap: 10px;
    
    button {
        outline: 0;
        border: 0;
        background: #868686;
        color: #fff;
        padding: 5px 10px;
        border-radius: 4px;
        font-size: 14px;
        font-weight: 600;
        transition: 0.3s;
        &:hover {
            background: #0071dbaf;
        }

        &:nth-child(${props => props.active + 1}) {
            background: #0071db;
        }
    }
`;